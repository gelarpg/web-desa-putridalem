export async function getVillageProductApi(village_code: number, page: number, limit: number) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/product?village_code=${village_code}&page=${page}&limit=${limit}`, {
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

export async function getProductDetailApi(id: number) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/product?id=${id}`, {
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
