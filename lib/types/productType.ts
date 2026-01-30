import { Profile } from "./profileType"

export interface Category {
    id: number
    name: string
}

export interface ProductImage {
    id: number
    product_id: number
    image: string
}

export interface Product {
    id: number
    user_id: number
    profile: Profile
    name: string
    slug: string
    price: number
    category_ids: Category[]
    description: string
    product_images: ProductImage[]
    created_at: string
    updated_at: string
}