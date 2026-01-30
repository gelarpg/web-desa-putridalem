export type Province ={
    code:number
    name:string
}

export type District ={
    code:number
    province_code:number
    name:string
}

export type Subdistrict ={
    code:number
    district_code:number
    name:string
}

export type Village ={
    code:number
    subdistrict_code:number
    type:string
    name:string
    subdistrict:Subdistrict
    district:District
    province:Province
}

export type Dusun ={
    id:number
    name:string
}
export type Rw ={
    id:number
    name:string
}
export type Rt ={
    id:number
    name:string
}