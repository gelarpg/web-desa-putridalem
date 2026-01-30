import { Post } from '@/lib/types/postType'
import React from 'react'
import AvatarProfile from '../Avatar/AvatarProfile'
import { BaseImage } from '../BaseImage/BaseImage'

interface Props {
    data: Post
}
const PostCard = ({ data }: Props) => {
    return (
        <div
            className="bg-white p-4 border shadow-sm rounded-xl h-72 flex flex-col"
        >
            <div className="flex items-center gap-x-3 shrink-0 font-semibold">
                <div className="shrink-0">
                    <AvatarProfile
                        image={data?.profile.photo_profile}
                        fullname={data?.profile?.fullname}
                        size={"size-12"}
                    />
                </div>

                <div className="grow">
                    <h1 className=" text-gray-900">{data?.profile.fullname}</h1>
                    <div className="flex justify-start items-center gap-1">
                        <p className="text-xs text-gray-600 ">
                            {data.profile.role.name}
                        </p>
                        <div className="border-e border-gray-300 h-3"></div>
                        <p className="text-xs text-gray-600 capitalize">
                            {data.profile.village.type} {data.profile.village.name}{" "}
                        </p>
                    </div>
                </div>
            </div>
            <div className="mt-2 flex-1 flex flex-col">
                <p
                    className="text-base text-gray-800 line-clamp-3"
                    dangerouslySetInnerHTML={{ __html: data.content }}
                />
                {data.post_images.length !== 0 && (
                    <div className="flex-1 mt-2 relative">
                        <BaseImage
                            className="absolute inset-0 w-full h-full rounded-lg object-cover"
                            src={data.post_images[0]?.image}
                            alt="post_images"
                        />
                    </div>
                )}
            </div>
        </div>
    )
}

export default PostCard