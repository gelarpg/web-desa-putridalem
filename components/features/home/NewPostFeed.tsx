"use client"
import { BaseImage } from '@/components/ui/BaseImage/BaseImage';
import { useVillage } from '@/context/VillageContext';
import { AppDispatch, RootState } from '@/redux/store';
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import * as motion from "motion/react-client";
import { getVillagePost, resetPosts } from '@/redux/features/post/postSlice';
import PostCard from '@/components/ui/Card/PostCard';
import AvatarProfile from '@/components/ui/Avatar/AvatarProfile';
import Marquee from 'react-fast-marquee';

const NewPostFeed = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { village_code } = useVillage();
  const { posts } = useSelector(
    (state: RootState) => state.post
  );
  useEffect(() => {
    dispatch(resetPosts())
    dispatch(getVillagePost({ village_code: village_code, page: 1, limit: 5 }));
  }, [dispatch, village_code]);
  return (
    <div className='my-28'>
      <div className=" mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
        >
          <h1 className='text-3xl text-center  text-lime-900 font-bold'>Update Terus Kegiatan Warga</h1>
          <p className='text-center mb-6 text-sm'>Ikuti setiap perkembangan kegiatan masyarakat sebagai wujud kebersamaan dan keterbukaan informasi.</p>
        </motion.div>

        <Marquee pauseOnHover speed={40} gradient={true}>
          <div className="flex gap-4 px-2">
            {posts?.length === 0
              ? [...Array(5)].map((_, index) => (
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
              ))
              : posts.map((post, index) => (
                <div key={index} className="min-w-[300px]">
                  <PostCard data={post} />
                </div>
              ))}
          </div>
        </Marquee>

      </div>
    </div>
  )
}

export default NewPostFeed