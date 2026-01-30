import { Profile } from "./profileType"

export interface Topic {
  id: number
  name: string
}

export interface ArticleImage {
  id: number
  article_id: number
  image: string
}

export interface Hashtag {
  id: number
  name: string
}

export interface Article {
  id: number
  user_id: number
  profile: Profile
  title: string
  slug: string
  topics: Topic[]
  content: string
  views:number
  has_image: string
  article_images: ArticleImage[]
  hashtags: Hashtag[]
  created_at: string
  updated_at: string
}