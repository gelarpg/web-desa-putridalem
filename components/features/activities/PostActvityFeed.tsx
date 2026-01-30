"use client"
import { PostLoader } from '@/components/Loader/MainLoader';
import AvatarProfile from '@/components/ui/Avatar/AvatarProfile';
import { BaseImage } from '@/components/ui/BaseImage/BaseImage';
import PostCard from '@/components/ui/Card/PostCard';
import SimpleHero from '@/components/ui/Hero/SimpleHero';
import { useVillage } from '@/context/VillageContext';
import useDebounce from '@/hook/useDebounce';
import { getVillagePost, resetPosts } from '@/redux/features/post/postSlice';
import { getVillageProfile } from '@/redux/features/village-profile/villageProfileSlice';
import { AppDispatch, RootState } from '@/redux/store';
import { useRouter } from 'next/navigation';
import React, { useCallback, useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux';

const PostActvityFeed = () => {
    const router = useRouter();
    const { village_code } = useVillage();
    const dispatch = useDispatch<AppDispatch>();

    const { posts, loading, page, hasMore, code } = useSelector(
        (state: RootState) => state.post
    );

    const { village_profile } = useSelector((state: RootState) => state.village_profile);


    const loadMore = useDebounce(() => {
        if (!loading && hasMore) {
            dispatch(getVillagePost({ village_code: village_code, page, limit: 4 }));
        }
    }, 300);

    const observer = useRef<IntersectionObserver>(null);
    const lastElementRef = useCallback(
        (node: HTMLDivElement | null) => {
            if (loading ?? !node) return;
            if (observer.current) observer.current.disconnect();
            observer.current = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    loadMore();
                }
            });
            if (node) observer.current.observe(node);
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [loading, hasMore, page]
    );


    useEffect(() => {
        dispatch(resetPosts());
        dispatch(getVillagePost({ village_code: village_code, page: 1, limit: 4 }));

        dispatch(getVillageProfile({ village_code: village_code }));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return (
        <div className="">
            <SimpleHero
                name={`Kegiatan ${village_profile?.village.type || ""}  ${village_profile?.village.name || ""}`}
                description="Ikuti setiap perkembangan kegiatan masyarakat sebagai wujud kebersamaan dan keterbukaan informasi."
            />
            {village_profile && (
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-2 w-7xl max-w-7xl mx-auto mt-6 px-2 mb-10">
                    {posts.length === 0 ? (
                        <>
                            {[...Array(4)].map((_, index) => (
                                <div
                                    key={index}
                                    className="min-w-[300px] bg-white p-4 border shadow-sm rounded-xl h-72 flex flex-col"
                                >
                                    <div className="flex justify-start items-center gap-2">
                                        <AvatarProfile
                                            image={"https://placehold.co/50x50?text=profil"}
                                            fullname={""}
                                            size={"size-12"}
                                        />
                                        <div className="flex flex-col w-full space-y-3">
                                            <div className="h-2 w-1/2 bg-gray-200 rounded-full"></div>
                                            <div className="h-2 w-1/3 bg-gray-200 rounded-full"></div>
                                        </div>
                                    </div>

                                    <div className="space-y-2 pt-2">
                                        <div className="h-2 bg-gray-200 rounded-full"></div>
                                        <div className="h-2 w-1/2 bg-gray-200 rounded-full"></div>
                                        <div className="h-2 w-1/3 bg-gray-200 rounded-full"></div>
                                    </div>

                                    <div className="flex-1 mt-2 relative">
                                        <BaseImage
                                            className="absolute inset-0 w-full h-full rounded-lg object-cover"
                                            src=""
                                            alt="post_images"
                                        />
                                    </div>
                                </div>
                            ))}
                        </>
                    ) : (
                        <>
                            {posts.map((post, index) => (
                                <div
                                    key={index}
                                    ref={
                                        index === posts.length - 1
                                            ? lastElementRef
                                            : undefined
                                    }
                                >
                                    <PostCard data={post} />
                                </div>
                            ))}
                            {loading && posts.length > 0 && <PostLoader/>}
                        </>
                    )}
                </div>
            )}
        </div>
    )
}

export default PostActvityFeed