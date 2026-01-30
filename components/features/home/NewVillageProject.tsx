"use client"
import { BaseImage } from '@/components/ui/BaseImage/BaseImage';
import { useVillage } from '@/context/VillageContext';
import { getVillageProjects, resetVillageProjects } from '@/redux/features/village-project/villageProjectSlice';
import { AppDispatch, RootState } from '@/redux/store';
import Link from 'next/link';
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import * as motion from "motion/react-client";
import ProjectCard from '@/components/ui/Card/ProjectCard';

const NewVillageProject = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { village_code } = useVillage();
    const { village_projects, loading, code } = useSelector(
        (state: RootState) => state.village_project
    );

    useEffect(() => {
        dispatch(resetVillageProjects())
        dispatch(getVillageProjects({ village_code: village_code, page: 1, limit: 4 }));
    }, [dispatch, village_code]);
    return (
        <div className='my-28 px-2'>
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{
                        duration: 0.8,
                        ease: "easeOut",
                    }}
                >
                    <h1 className='text-3xl text-center  text-lime-900 font-bold'>Proyek Yang Berjalan</h1>
                    <p className='text-center mb-6 text-sm'>Menyajikan informasi lengkap mengenai progres proyek, kegiatan, dan pembangunan secara transparan dan real-time untuk seluruh masyarakat.</p>
                </motion.div>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-2">
                    {village_projects.length === 0 ? (
                        <>
                            {[...Array(4)].map((_, index) => (
                                <div key={index}>
                                    <BaseImage
                                        src={""}
                                        alt="project_image"
                                        className="w-full h-60 min-h-60 rounded-xl object-cover brightness-75 hover:brightness-100 transition duration-500 ease-in-out"
                                    />
                                    <div className=" px-2 w-full space-y-3">
                                        <div className="w-2/3 h-2 bg-gray-200 rounded-full" />
                                        <div className="w-1/2 h-2 bg-gray-200 rounded-full" />
                                    </div>
                                </div>
                            ))}
                        </>

                    ) : (
                        <>
                            {village_projects.map((data, index) => (
                                <div key={index} >
                                    <ProjectCard data={data} />
                                </div>
                            ))}
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}

export default NewVillageProject