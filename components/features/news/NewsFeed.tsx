"use client";
import { ArticleLoader } from "@/components/Loader/MainLoader";
import ArticleCard from "@/components/ui/Card/ArticleCard";
import SimpleHero from "@/components/ui/Hero/SimpleHero";
import { useVillage } from "@/context/VillageContext";
import useDebounce from "@/hook/useDebounce";
import { getVillageArticle, resetArticles } from "@/redux/features/article/articleSlice";
import { getVillageProfile } from "@/redux/features/village-profile/villageProfileSlice";
import { AppDispatch, RootState } from "@/redux/store";
import React, { useCallback, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";


const NewsFeed = () => {

    const { village_code } = useVillage();
    const dispatch = useDispatch<AppDispatch>();
    const { code, articles, loading, hasMore, page } = useSelector(
        (state: RootState) => state.article
    );

    const { village_profile } = useSelector((state: RootState) => state.village_profile);
    const loadMoreData = useDebounce(() => {
        if (!loading && hasMore) {
            dispatch(getVillageArticle({ village_code: village_code, page, limit: 4 }));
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
        [loading, hasMore, page]
    );

    useEffect(() => {
        dispatch(resetArticles());
        dispatch(getVillageArticle({ village_code: village_code, page: 1, limit: 4 }));
        dispatch(getVillageProfile({ village_code: village_code }));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return (
        <div className="px-2">
            <SimpleHero
                name={`Berita ${village_profile?.village.type || ""}  ${village_profile?.village.name || ""}`}
                description="Semua kabar terbaru kami rangkum untuk memastikan masyarakat selalu terhubung dengan setiap perkembangan."
            />
            {village_profile && (
                <div className="lg:w-7xl lg:max-w-7xl lg:mx-auto grid grid-cols-1 lg:grid-cols-3 gap-2 mt-6">
                    {loading && articles.length === 0 ? (
                        <>
                            <ArticleLoader />
                            <ArticleLoader />
                            <ArticleLoader />
                            <ArticleLoader />
                        </>
                    ) : (
                        <>
                            {articles.map((article, index) => (
                                <div
                                    key={index}
                                    ref={
                                        index === articles.length - 1
                                            ? lastElementRef
                                            : undefined
                                    }
                                >
                                    <ArticleCard data={article} />
                                </div>
                            ))}
                            {loading && articles.length > 0 && <ArticleLoader />}
                        </>
                    )}
                </div>
            )}
        </div>
    );
};

export default NewsFeed;
