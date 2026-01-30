"use client";
import { AppDispatch, RootState } from "@/redux/store";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BaseImage } from "@/components/ui/BaseImage/BaseImage";
import { getVillageProject, resetVillageProject } from "@/redux/features/village-project/villageProjectSlice";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

interface Props {
    project_id: number;
}

const VillageProjectDetail = ({ project_id }: Props) => {
    const dispatch = useDispatch<AppDispatch>();
    const { village_project } = useSelector(
        (state: RootState) => state.village_project
    );

    useEffect(() => {
        dispatch(resetVillageProject());
        dispatch(getVillageProject({ id: project_id }));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className=" flex flex-col justify-start items-start gap-4 mx-auto lg:w-[60rem] lg:max-w-[60rem] px-2 pt-24 ">
            {village_project && (
                <>
                    {village_project?.project_images.length > 1 ? (

                        <Carousel
                            additionalTransfrom={0}
                            arrows={false}
                            autoPlay
                            centerMode={false}
                            className=""
                            containerClass="container-with-dots"
                            customTransition="all 1s linear"
                            dotListClass=""
                            draggable
                            focusOnSelect={false}
                            infinite
                            itemClass=""
                            keyBoardControl
                            minimumTouchDrag={80}
                            pauseOnHover
                            renderArrowsWhenDisabled={false}
                            renderButtonGroupOutside={false}
                            renderDotsOutside={false}
                            responsive={{
                                desktop: {
                                    breakpoint: {
                                        max: 3000,
                                        min: 1024,
                                    },
                                    items: 1,
                                    partialVisibilityGutter: 40,
                                },
                                mobile: {
                                    breakpoint: {
                                        max: 464,
                                        min: 0,
                                    },
                                    items: 1,
                                    partialVisibilityGutter: 30,
                                },
                                tablet: {
                                    breakpoint: {
                                        max: 1024,
                                        min: 464,
                                    },
                                    items: 2,
                                    partialVisibilityGutter: 30,
                                },
                            }}
                            rewind={false}
                            rewindWithAnimation={false}
                            rtl={false}
                            shouldResetAutoplay
                            showDots={false}
                            sliderClass=""
                            slidesToSlide={1}
                            swipeable
                            transitionDuration={2000}
                        >

                            {village_project?.project_images.map(
                                (item, index) => (
                                    <div key={index} className=" px-1">
                                        <BaseImage
                                            className="lg:h-96 w-full aspect-square object-cover"
                                            src={item?.image}
                                            alt="project_image"
                                        />
                                    </div>
                                )
                            )}
                        </Carousel>
                    ) : (
                        <BaseImage
                            className="lg:h-96 w-full aspect-square object-cover"
                            src={village_project?.project_images[0]?.image}
                            alt="project_image"
                        />
                    )}
                    <h1 className="text-2xl font-semibold ">{village_project?.title}</h1>
                    <p className="text-gray-500">
                        <span className="me-2">Proyek dilaksanakan pada:</span>
                        {new Date(village_project?.date as string).toLocaleDateString(
                            "id-ID",
                            {
                                day: "numeric", // Contoh: 24
                                month: "long", // Contoh: November
                                year: "numeric", // Contoh: 2025
                            },
                        )}
                    </p>
                    <p
                        className="main-content"
                        dangerouslySetInnerHTML={{ __html: village_project?.description || "" }}
                    />
                </>
            )}
        </div>
    );
};

export default VillageProjectDetail;
