import { VillageProject } from '@/lib/types/villageProjectType'
import Link from 'next/link'
import React from 'react'
import { BaseImage } from '../BaseImage/BaseImage'

interface Props {
    data: VillageProject
}
const ProjectCard = ({ data }: Props) => {
    return (
        <div>
            <BaseImage
                src={data.project_images[0]?.image}
                alt='project_image'
                className="w-full h-60 min-h-60 rounded-xl object-cover brightness-75 hover:brightness-100 transition duration-500 ease-in-out"
            />
            <Link href={`/projects/${data.id}`} className='text-base font-semibold line-clamp-2'>{data.title}</Link>
        </div>
    )
}

export default ProjectCard