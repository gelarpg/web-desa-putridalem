"use client"
import { BaseImage } from '@/components/ui/BaseImage/BaseImage';
import { useVillage } from '@/context/VillageContext';
import { AppDispatch, RootState } from '@/redux/store';
import Link from 'next/link';
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import * as motion from "motion/react-client";
import { getVillageArticle, resetArticles } from '@/redux/features/article/articleSlice';
import { BlueBadge } from '@/components/ui/Badge';
import ArticleCard from '@/components/ui/Card/ArticleCard';

const HotNewsFeed = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { village_code } = useVillage();
    const { articles, loading, code } = useSelector(
        (state: RootState) => state.article
    );
    useEffect(() => {
        dispatch(resetArticles())
        dispatch(getVillageArticle({ village_code: village_code, page: 1, limit: 2 }));
    }, [dispatch, village_code]);
    return (
        <div className='my-28 max-w-7xl mx-auto px-2'>
            <div className="flex flex-col lg:flex-row items-center">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{
                        duration: 0.8,
                        ease: "easeOut",
                    }}
                    className='w-full lg:w-1/2'
                >
                    <h1 className='text-3xl text-start  text-lime-900 font-bold'>Berita Terkini</h1>
                    <p className='text-start mb-6 text-sm'>Semua kabar terbaru kami rangkum untuk memastikan masyarakat selalu terhubung dengan setiap perkembangan.</p>
                </motion.div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 w-full lg:w-1/2 ">
                    {articles.length === 0 ? [...Array(2)].map((_, index) => (
                        <div key={index} className='min-w-[300px]  bg-white border border-gray-200 shadow-md rounded-xl'>
                            <BaseImage
                                src={""}
                                alt="article_image"
                                className="w-full h-60 min-h-60 rounded-t-xl object-cover brightness-75 hover:brightness-100 transition duration-500 ease-in-out"
                            />
                            <div className=" p-2 w-full space-y-3">
                                <div className="w-2/3 h-2 bg-gray-200 rounded-full" />
                                <div className="w-1/2 h-2 bg-gray-200 rounded-full" />
                            </div>
                        </div>
                    )) : articles.map((data, index) => (
                        <div key={index} className="min-w-[300px]">
                            <ArticleCard data={data} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default HotNewsFeed