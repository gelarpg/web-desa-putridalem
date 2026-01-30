export const getVillageProfileApi = async (village_code: number) => {
    try {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/village-profile/${village_code}`,
            {
                method: "GET",
                headers: {
                    'Accept': 'application/json',
                }
            }
        );
        const response = await res.json();
        return response;
    } catch (error) {
        console.log(error);
    }
}