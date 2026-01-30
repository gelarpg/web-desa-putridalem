"use client";
import { ProductLoader } from "@/components/Loader/MainLoader";
import { BaseImage } from "@/components/ui/BaseImage/BaseImage";
import ProductCard from "@/components/ui/Card/ProductCard";
import SimpleHero from "@/components/ui/Hero/SimpleHero";
import { useVillage } from "@/context/VillageContext";
import useDebounce from "@/hook/useDebounce";
import { getVillageProduct, resetProducts } from "@/redux/features/product/productSlice";
import { getVillageProfile } from "@/redux/features/village-profile/villageProfileSlice";
import { AppDispatch, RootState } from "@/redux/store";
import React, { useCallback, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";


const VillageProductFeed = () => {
    const { village_code } = useVillage();
    const dispatch = useDispatch<AppDispatch>();
    const { code, products, page, hasMore, loading } = useSelector(
        (state: RootState) => state.product
    );

    const { village_profile } = useSelector((state: RootState) => state.village_profile);

    const loadMoreData = useDebounce(() => {
        if (!loading && hasMore) {
            dispatch(getVillageProduct({ village_code: village_code, page, limit: 5 }));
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
        dispatch(resetProducts());
        dispatch(getVillageProduct({ village_code: village_code, page: 1, limit: 5 }));
        dispatch(getVillageProfile({ village_code: village_code }));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return (
        <div className="px-2">
            <SimpleHero
                name={`Produk ${village_profile?.village.type || " "}  ${village_profile?.village.name || " "}`}
                description="Beragam produk unggulan hasil kreativitas masyarakat desa, mulai dari olahan pangan, kerajinan, hingga inovasi UMKM. Dibuat dengan bahan lokal dan sentuhan kearifan tradisional untuk menghadirkan kualitas terbaik bagi semua."
            />
            {village_profile && (

                <div className="lg:w-7xl lg:max-w-7xl lg:mx-auto grid grid-cols-2 lg:grid-cols-5 gap-2 my-6">
                    <>
                        {loading && products.length === 0 ? (
                            <>
                                {Array.from({ length: 5 }).map((_, index) => (
                                    <ProductLoader key={index} />
                                ))}
                            </>
                        ) : (
                            <>
                                {page === 2 && code === 404 ? (
                                    <>
                                        {Array.from({ length: 5 }).map((_, index) => (
                                            <div
                                                key={index}
                                                className="w-full cursor-pointer  "
                                            >
                                                <BaseImage
                                                    className="w-full h-60 min-h-60 rounded-xl object-cover"
                                                    src={''}
                                                    alt="product_image"
                                                />
                                                <div className="flex flex-col gap-1 mt-2">
                                                    <div className="h-2 w-1/5 bg-gray-200 rounded-full"></div>
                                                    <div className="h-2 w-full bg-gray-200 rounded-full mt-3"></div>
                                                    <div className="h-2 w-1/3 bg-gray-200 rounded-full"></div>
                                                </div>
                                            </div>
                                        ))}
                                    </>
                                ) : (
                                    <>
                                        {products.map((product, index) => (
                                            <div
                                                key={index}
                                                ref={
                                                    index === products.length - 1
                                                        ? lastElementRef
                                                        : undefined
                                                }
                                            >
                                                <ProductCard data={product} />
                                            </div>
                                        ))}
                                        {loading && products.length > 0 && <ProductLoader />}
                                    </>
                                )}
                            </>
                        )}
                    </>

                </div>
            )}
        </div>
    );
};

export default VillageProductFeed;
