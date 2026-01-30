import { Product } from "@/lib/types/productType";
import React from "react";
import { BaseImage } from "../BaseImage/BaseImage";
import ProductDetailModal from "@/components/features/products/ProductDetailModal";

interface Props {
  data: Product;
}
const ProductCard = ({ data }: Props) => {
  return (
    <div
      className="w-full bg-white hover:bg-gray-100 rounded-xl"
    >
      <BaseImage
        className="w-full h-60 min-h-60 rounded-xl object-cover"
        src={data?.product_images[0]?.image}
        alt="produt_image"
      />
      <div className="flex flex-col gap-1 pt-2 ">
        <p className="text-lg text-gray-900 font-bold">
          {new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0,
          }).format(data?.price)}
        </p>
        <ProductDetailModal data={data} />
      </div>
    </div>
  );
};

export default ProductCard;
