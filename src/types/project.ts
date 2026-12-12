export type ProjectCategory = 'residential' | 'commercial' | 'restoration'

export type ProjectFilter = 'all' | ProjectCategory

export interface GalleryImage {
  src: string
  caption: string
}

/** One entry in public/data/projects.json */
export interface Project {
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
