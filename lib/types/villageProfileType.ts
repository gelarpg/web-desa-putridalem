import { District, Province, Subdistrict, Village } from "./addressType"

export type VillageProfile = {
    id: number
    village: Village
    subdistrict: Subdistrict
    district: District
    province: Province
    user_total: number
    headman: string
    headman_photo: string
    headman_address: string
    secretary: string
    village_logo: string
    village_image: string
    village_address: string
    village_about: string
    map: any
    telephone: string
    email: string
    facebook: string
    instagram: string
    youtube: string
    premium: number
    link_web: string;
}