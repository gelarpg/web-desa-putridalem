import { District, Dusun, Province, Rt, Rw, Subdistrict, Village } from "./addressType"
import { User } from "./userType"
export type Profile = {
    id: number
    uuid: string
    user: User
    fullname: string
    photo_profile: string
    background_image: string
    gender: string
    telp: string
    birthdate: string
    role: Role
    province: Province
    district: District
    subdistrict: Subdistrict
    village: Village
    dusun: Dusun
    rukun_warga: Rw
    rukun_tetangga: Rt
    store_name: string
    store_telp: string
    post_total: number
    article_total: number
    product_total: number
    community_total: number
    followers_total: number
    following_total: number
    is_follow: boolean
}

export type Role = {
    id: number
    name: string
}

export type Gender = {
    id: number,
    name: string
}