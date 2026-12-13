/**
 * Builds the project list from the folders in src/projects. Vite gathers them
 * when the site is built, so adding a folder is all it takes: see
 * src/projects/README.md.
 */
import type { GalleryImage, Project, ProjectCategory, ProjectInfo, ProjectSummary } from '../types/project'

const INFO = import.meta.glob<ProjectInfo>('../projects/*/project.json', { eager: true, import: 'default' })

const PHOTOS = import.meta.glob<string>('../projects/**/*.{webp,jpg,jpeg,png,avif,WEBP,JPG,JPEG,PNG,AVIF}', {
  eager: true,
  query: '?url',
  import: 'default',
})

/** Tabs of the Project Pictures page; `id` is also the folder name */
const PICTURE_SECTIONS = [
  { id: 'exterior', label: 'Exterior' },
  { id: 'interior', label: 'Interior' },
  { id: 'plans', label: '2D Plans' },
  { id: 'renders', label: '3D Renders' },
  { id: 'site', label: 'Site & Landscape' },
  { id: 'construction', label: 'Construction' },
]

/** Stand-in photos, for projects marked "samplePhotos" that lack their own */
const SAMPLE = '_sample'

/** The photos directly inside one folder, in file-name order */
function photosIn(folder: string) {
  const prefix = `../projects/${folder}/`
  return Object.entries(PHOTOS)
    .filter(([path]) => path.startsWith(prefix) && !path.slice(prefix.length).includes('/'))
    .map(([path, url]) => ({ file: path.slice(prefix.length), url }))
    .sort((a, b) => a.file.localeCompare(b.file, 'en', { numeric: true }))
}

/** "02-front-elevation.webp" -> "Front Elevation". A name written with spaces is kept as it is */
function captionFrom(file: string) {
  const name = file.replace(/\.[^.]+$/, '').replace(/^\d+[\s._-]+/, '')
  if (/^\d+$/.test(name)) return ''
  if (name.includes(' ')) return name
  return name
    .split(/[-_]+/)
    .map((word) => (/^\d+d$/i.test(word) ? word.toUpperCase() : word.charAt(0).toUpperCase() + word.slice(1)))
    .join(' ')
}

const toImage = ({ file, url }: { file: string; url: string }): GalleryImage => ({
  src: url,
  caption: captionFrom(file),
})

/** The list in project.json if there is one, otherwise everything in gallery/ */
function galleryOf(id: string, info: ProjectInfo) {
  const own = photosIn(`${id}/gallery`)
  if (!info.gallery) return own.map(toImage)

  const available = info.samplePhotos ? [...own, ...photosIn(`${SAMPLE}/gallery`)] : own
  return info.gallery.flatMap(({ photo, caption }) => {
    const found = available.find((p) => p.file === photo)
    return found ? [{ src: found.url, caption: caption ?? captionFrom(photo) }] : []
  })
}

function toProject(id: string, info: ProjectInfo): Project {
  const top = photosIn(id)
  const named = (name: string) => top.find((p) => p.file.replace(/\.[^.]+$/, '').toLowerCase() === name)?.url
  const cover = named('cover')
  const hero = named('hero')

  return {
    id,
    title: info.title ?? id,
    category: (info.category ?? '').toLowerCase() as ProjectCategory,
    location: info.location ?? '',
    year: String(info.year ?? ''),
    client: info.client ?? '',
    area: info.area ?? '',
    status: info.status ?? '',
    services: info.services ?? '',
    description: info.description ?? '',
    whatWeDid: info.whatWeDid ?? '',
    approach: info.approach,
    plotSize: info.plotSize,
    floors: info.floors,
    budgetRange: info.budgetRange,
    teamSize: info.teamSize,
    materials: info.materials ?? [],
    // blanks left over from the template are not shown
    technicalSpecs: Object.fromEntries(Object.entries(info.technicalSpecs ?? {}).filter(([, value]) => value)),
    // one picture can stand in for the other until both are supplied
    thumbnail: cover ?? hero ?? '',
    hero: hero ?? cover ?? '',
    gallery: galleryOf(id, info),
  }
}

/** Every project, in the order given by "order" in its project.json */
export const PROJECTS: Project[] = Object.entries(INFO)
  .map(([path, info]) => ({ id: path.split('/').at(-2)!, info }))
  .filter(({ id }) => !id.startsWith('_'))
  .sort((a, b) => (a.info.order ?? Infinity) - (b.info.order ?? Infinity) || a.id.localeCompare(b.id))
  .map(({ id, info }) => toProject(id, info))

/** What the grids on the Home and Projects pages need */
export const PROJECT_CARDS: ProjectSummary[] = PROJECTS.map((p) => ({
  id: p.id,
  title: p.title,
  location: p.location,
  year: p.year,
  category: p.category,
  image: p.thumbnail,
}))

/** The Project Pictures tabs for one project; a tab with no photos is left out */
export function pictureSections(id: string) {
  const useSamples = INFO[`../projects/${id}/project.json`]?.samplePhotos
  return PICTURE_SECTIONS.map((section) => {
    let photos = photosIn(`${id}/${section.id}`)
    // a project's own plans are drawings, which must not be cropped like photos
    const drawings = section.id === 'plans' && photos.length > 0
    if (!photos.length && useSamples) photos = photosIn(`${SAMPLE}/${section.id}`)
    return { ...section, drawings, images: photos.map(toImage) }
  }).filter((section) => section.images.length)
}
