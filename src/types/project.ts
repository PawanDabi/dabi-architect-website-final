export type ProjectCategory = 'residential' | 'commercial' | 'restoration'

export type ProjectFilter = 'all' | ProjectCategory

export interface GalleryImage {
  src: string
  caption: string
}

/** Extra details a project shows only if its project.json has them */
interface OptionalDetails {
  /** second paragraph under "What We Did" */
  approach?: string
  plotSize?: string
  floors?: string
  budgetRange?: string
  teamSize?: string
}

/** What src/projects/<id>/project.json holds; the folder name is the id */
export interface ProjectInfo extends OptionalDetails {
  /** lower numbers are listed first */
  order?: number
  title?: string
  category?: string
  location?: string
  year?: string
  client?: string
  area?: string
  status?: string
  services?: string
  description?: string
  whatWeDid?: string
  materials?: string[]
  technicalSpecs?: Partial<Record<string, string>>
  /** use the stand-in photos of _sample wherever the project has none */
  samplePhotos?: boolean
  /** pictures and captions for the project page; without it, all of gallery/ */
  gallery?: { photo: string; caption?: string }[]
}

/** A project as the pages use it, built by src/data/projects.ts */
export interface Project extends OptionalDetails {
  id: string
  title: string
  location: string
  year: string
  category: ProjectCategory
  client: string
  area: string
  status: string
  services: string
  hero: string
  thumbnail: string
  description: string
  whatWeDid: string
  materials: string[]
  technicalSpecs: Partial<Record<string, string>>
  gallery: GalleryImage[]
}

/** The shorter form used by the grids on the Home and Projects pages */
export interface ProjectSummary
  extends Pick<Project, 'id' | 'title' | 'location' | 'year' | 'category'> {
  image: string
}
