import { Article } from '@/lib/types/articleType'
import Link from 'next/link'
import React from 'react'
import { BlueBadge } from '../Badge'
import { BaseImage } from '../BaseImage/BaseImage'

interface Props {
    data: Article
}
const ArticleCard = ({ data }: Props) => {
    return (
        <div className=" bg-white border border-gray-200 shadow-md rounded-xl">
            <BaseImage
                src={data.article_images[0]?.image}
                alt='article_images'
                className="w-full h-60 min-h-60 rounded-t-xl object-cover brightness-75 hover:brightness-100 transition duration-500 ease-in-out"
            />
            <div className=" flex flex-col p-2 space-y-3">
                <div className="flex items-center">
                {data.topics?.slice(0, 2).map((topic, index) => (
                    <BlueBadge key={index} name={topic.name} />
                ))}
                </div>
                <Link href={`/news/${data.id}/${data.slug}`} className='text-base font-semibold line-clamp-2'>{data.title}</Link>
            </div>
        </div>
    )
}

export default ArticleCard