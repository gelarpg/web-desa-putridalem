"use client";

import { BaseImage } from "@/components/ui/BaseImage/BaseImage";
import ProjectCard from "@/components/ui/Card/ProjectCard";
import SimpleHero from "@/components/ui/Hero/SimpleHero";
import { useVillage } from "@/context/VillageContext";
import useDebounce from "@/hook/useDebounce";
import { getVillageProfile } from "@/redux/features/village-profile/villageProfileSlice";
import { getVillageProjects, resetVillageProjects } from "@/redux/features/village-project/villageProjectSlice";
import { AppDispatch, RootState } from "@/redux/store";
import React, { useCallback, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";


const VillageProjectFeed = () => {
    const { village_code } = useVillage();
    const dispatch = useDispatch<AppDispatch>();
    const { village_projects, page, limit, hasMore, loading } = useSelector(
        (state: RootState) => state.village_project,
    );
    const { village_profile } = useSelector((state: RootState) => state.village_profile);

    const loadMoreData = useDebounce(() => {
        if (!loading && hasMore) {
            dispatch(getVillageProjects({ village_code: village_code, page, limit: 4 }));
        }
    }, 300);

    const observer = useRef<IntersectionObserver>(null);
    const lastElementRef = useCallback(
        (node: HTMLDivElement | null) => {
            if (loading ?? !node) return;
            if (observer.current) observer.current.disconnect();
            observer.current = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    loadMoreData();
                }
            });
            if (node) observer.current.observe(node);
        },
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [loading, hasMore, page],
    );

    useEffect(() => {
        dispatch(resetVillageProjects());
        dispatch(getVillageProjects({ village_code: village_code, page: 1, limit: 4 }));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return (
        <div className="">
            <SimpleHero
                name={`Proyek ${village_profile?.village.type || ""}  ${village_profile?.village.name || ""}`}
                description="Ruang kolaborasi masyarakat desa untuk menciptakan solusi, mengembangkan potensi lokal, dan menghadirkan perubahan nyata melalui inovasi, kreativitas, dan teknologi."
            />
            {village_profile && (
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-2 w-7xl max-w-7xl mx-auto mt-6 px-2 mb-10">
                    {village_projects.length === 0 ? (
                        <>
                            {[...Array(3)].map((_, index) => (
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
                            <>
                                {village_projects.map((village_project, index) => (
                                    <div
                                        key={index}
                                        ref={
                                            index === village_projects.length - 1
                                                ? lastElementRef
                                                : undefined
                                        }
                                    >
                                        <ProjectCard data={village_project} />
                                    </div>
                                ))}
                                {loading && village_projects.length > 0 && "Loading..."}
                            </>
                        </>
                    )}
                </div>
            )}
        </div>
    );
};

export default VillageProjectFeed;
