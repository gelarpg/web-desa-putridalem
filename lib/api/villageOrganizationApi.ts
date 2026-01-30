export async function getVillageOrgApi(village_code: number, page:number, limit:number) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/village-organization?village_code=${village_code}&page=${page}&limit=${limit}`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
            }
        })
        const response = await res.json()
        return response
    } catch (error) {
        console.log(error)
    }
}

export async function getVillageOrgDetailApi(id: number) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/village-organization/${id}`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
            }
        })
        const response = await res.json()
        return response
    } catch (error) {
        console.log(error)
    }
}

export async function getVillageOrgByTypeApi(village_code: number, type_organization:number, page:number, limit:number) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/village-organization?village_code=${village_code}&type_organization=${type_organization}&page=${page}&limit=${limit}`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
            }
        })
        const response = await res.json()
        return response
    } catch (error) {
        console.log(error)
    }
}

export async function getVillageOrgMemberApi(village_organization_id: number, page:number, limit:number) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/village-organization-member?village_organization_id=${village_organization_id}&page=${page}&limit=${limit}`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
            }
        })
        const response = await res.json()
        return response
    } catch (error) {
        console.log(error)
    }
}
