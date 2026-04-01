export interface ApiJob {
  id: string
  title: string
  company: string
  location: string
  city: string
  province: string
  salary_min: number | null
  salary_max: number | null
  salary_text: string | null
  job_type: string
  experience: string
  description: string
  requirements: string[]
  benefits: string[]
  source: string
  source_url: string
  posted_at: string
  created_at: string
}

export interface ApiArticle {
  id: string
  title: string
  slug: string
  category: string
  content: string
  excerpt: string | null
  tags: string[]
  read_time: number
  featured_image: string | null
  meta_description: string | null
  published_at: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  hasMore: boolean
}
