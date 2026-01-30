"use client"
import { BaseImage } from '@/components/ui/BaseImage/BaseImage';
import { useVillage } from '@/context/VillageContext';
import { AppDispatch, RootState } from '@/redux/store';
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import * as motion from "motion/react-client";
import { getVillageProduct, resetProducts } from '@/redux/features/product/productSlice';
import ProductCard from '@/components/ui/Card/ProductCard';

const NewProductFeed = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { village_code } = useVillage();
  const { products } = useSelector(
    (state: RootState) => state.product
  );
  useEffect(() => {
    dispatch(resetProducts())
    dispatch(getVillageProduct({ village_code: village_code, page: 1, limit: 6 }));
  }, [dispatch, village_code]);
  return (
    <div className='my-28'>
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
        >
          <h1 className='text-3xl text-center  text-lime-900 font-bold'>Rasa dan Karya Nusantara</h1>
          <p className='text-center mb-6 text-sm'>Menghadirkan karya terbaik masyarakat dengan kualitas unggulan, cita rasa lokal, dan semangat gotong royong untuk mendukung kemandirian ekonomi bersama.</p>
        </motion.div>


        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 px-2">
          {products?.length === 0
            ? [...Array(6)].map((_, index) => (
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
            ))
            : products.map((product, index) => (
              <div key={index} className="">
                <ProductCard data={product} />
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}

export default NewProductFeed