export type VillageProject = {
    id: number,
    village_code: number,
    title: string,
    description: string,
    project_images: [
        {
            id: number,
            project_id: number,
            image: string
        }
    ],
    date: string
}