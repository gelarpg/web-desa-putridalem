import { Profile } from "./profileType"

export type PostImage = {
  id: number,
  post_id: number,
  image: string,
}
export type PostVideo = {
  id: number,
  post_id: number,
  video: string,
}

export type Post = {
  id: number
  user_id: number
  profile: Profile
  content: string
  is_like: boolean
  post_images: PostImage[]
  post_videos: PostVideo[]
  comments: any[]
  like_count: number
  comment_count: number
  created_at: string
  updated_at: string
}
