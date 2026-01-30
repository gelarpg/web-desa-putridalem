"use client";
import {
    getArticleDetail,
    resetArticle,
} from "@/redux/features/article/articleSlice";
import { AppDispatch, RootState } from "@/redux/store";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { BlueBadge } from "@/components/ui/Badge";
import AvatarProfile from "@/components/ui/Avatar/AvatarProfile";
import { BaseImage } from "@/components/ui/BaseImage/BaseImage";
import { HiOutlineNewspaper } from "react-icons/hi";
import { ArticleLoader, ListPulseLoader } from "@/components/Loader/MainLoader";
import NewsShareDropdown from "./NewsShareDropdown";

interface Props {
    id: number;
}

const NewsDetail = ({ id }: Props) => {
    const dispatch = useDispatch<AppDispatch>();
    const { article, loading, code } = useSelector(
        (state: RootState) => state.article
    );

    useEffect(() => {
        dispatch(resetArticle());
        dispatch(getArticleDetail({ id: id }));
    }, [dispatch, id]);

    return (
        <div className="max-w-3xl px-4 pt-6 lg:pt-10 pb-12 sm:px-6 lg:px-1 mx-auto">
            {loading ? (
                <div className="mt-3 space-y-4">
                    <div className="w-32 mb-12">
                        <ListPulseLoader />
                    </div>
                    <ArticleLoader />
                    <div className="space-y-2">
                        {Array.from({ length: 4 }).map((_, index) => (
                            <ListPulseLoader key={index} />
                        ))}
                    </div>
                </div>
            ) : (
                <>
                    {code === 404 ? (
                        <div className="flex flex-col items-center">
                            <HiOutlineNewspaper className="w-52 h-52 text-gray-200" />
                            <p className="text-center">Tidak ada artikel</p>
                        </div>
                    ) : (
                        <>
                            {article && (
                                <div className="space-y-6">
                                    <div className="flex items-center gap-x-3 shrink-0">
                                        <div className="shrink-0">
                                            <AvatarProfile
                                                image={article?.profile.photo_profile}
                                                fullname={article?.profile.fullname}
                                                size={"size-10"}
                                            />
                                        </div>

                                        <div className="grow">
                                            <h1 className="font-semibold">
                                                {article?.profile.fullname}
                                            </h1>
                                            <div className="flex justify-start items-center gap-1 text-gray-500">
                                                <p className="text-sm ">
                                                    {new Date(article?.created_at).toLocaleDateString(
                                                        "id-ID",
                                                        {
                                                            day: "numeric",
                                                            month: "short",
                                                            year: "numeric",
                                                        }
                                                    )}
                                                </p>
                                                <div className="border-e border-gray-300 h-3"></div>
                                                <p className="text-sm  capitalize">
                                                    {article.profile.village.type}{" "}
                                                    {article.profile.village.name}{" "}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 ">
                                        {article?.title}
                                    </h1>
                                    {article?.article_images?.length > 0 ? (
                                        <Carousel
                                            additionalTransfrom={0}
                                            arrows
                                            autoPlaySpeed={3000}
                                            centerMode={false}
                                            className="py-3"
                                            containerClass="container"
                                            dotListClass=""
                                            draggable
                                            focusOnSelect={false}
                                            infinite={false}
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
                                                },
                                                mobile: {
                                                    breakpoint: {
                                                        max: 464,
                                                        min: 0,
                                                    },
                                                    items: 1,
                                                },
                                                tablet: {
                                                    breakpoint: {
                                                        max: 1024,
                                                        min: 464,
                                                    },
                                                    items: 1,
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
                                        >
                                            {article?.article_images?.map((image) => (
                                                <BaseImage
                                                    key={image.id}
                                                    src={image.image}
                                                    alt="article_image"
                                                    className="w-full h-96 object-cover "
                                                />
                                            ))}
                                        </Carousel>
                                    ) : (
                                        <BaseImage
                                            src={"https://placehold.co/600x400"}
                                            alt="article_image"
                                            className="w-full h-96 object-cover "
                                        />
                                    )}
                                    <div className="flex justify-end items-center gap-3 lg:mt-0 mt-2 ">
                                        <NewsShareDropdown article={article} />
                                    </div>
                                    <p
                                        className="article-content w-full my-4 text-gray-800 p-1 text-base"
                                        dangerouslySetInnerHTML={{ __html: article.content }}
                                    />

                                    <div className="px-1">
                                        <div className="flex flex-wrap gap-2">
                                            {article?.topics.map((item, index) => (
                                                <BlueBadge key={index} name={item.name} />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </>
            )}
        </div>
    );
};

export default NewsDetail;
