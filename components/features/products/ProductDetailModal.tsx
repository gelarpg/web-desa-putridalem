"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { IoIosArrowForward } from "react-icons/io";
import { IoClose } from "react-icons/io5";
import { BaseImage } from "../../ui/BaseImage/BaseImage";
import { Product } from "@/lib/types/productType";

interface Props {
  data: Product;
}
const ProductDetailModal = ({ data }: Props) => {
  const [modal, setModal] = useState(false);
  const handleModal = () => {
    setModal(!modal);
  };
  useEffect(() => {
    if (modal) {
      document.body.style.overflow = "hidden"; // Mencegah scroll
    } else {
      document.body.style.overflow = "auto"; // Mengembalikan scroll
    }

    return () => {
      document.body.style.overflow = "auto"; // Pastikan scroll kembali normal saat unmount
    };
  }, [modal]);
  return (
    <div>
      <button
        type="button"
        onClick={handleModal}
        className="w-fit inline-flex items-center line-clamp-2 text-base text-gray-900 hover:underline underline-offset-2 "
      >
        {data.name}
      </button>
      {modal && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-gray-100/50 bg-opacity-60 overflow-x-auto overflow-y-auto transition-all">
          <div className="relative bg-white rounded-lg shadow-lg w-full sm:max-w-4xl h-96 m-2">
            <div className="absolute top-3 end-2">
              <button
                type="button"
                onClick={handleModal}
                className="size-8 inline-flex justify-center items-center gap-x-2 rounded-full border border-transparent bg-gray-100 text-gray-800 hover:bg-gray-200 focus:outline-hidden focus:bg-gray-200 disabled:opacity-50 disabled:pointer-events-none "
                aria-label="Close"
                data-hs-overlay="#hs-danger-alert"
              >
                <IoClose className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-row items-start h-full ">
              <BaseImage
                src={data.product_images[0]?.image}
                alt="product_image"
                className="w-1/2 object-cover h-full"
              />
              <div className="flex flex-col items-start gap-2 p-2 space-y-1 mt-8 w-1/2 m-2">
                <h5 className="text-lg text-gray-900 font-semibold">{data.name}</h5>
                <p className="text-base">
                  {new Intl.NumberFormat("id-ID", {
                    style: "currency",
                    currency: "IDR",
                    maximumFractionDigits: 0,
                  }).format(data?.price)}
                </p>
                <p className=" main-content p-1 line-clamp-6" dangerouslySetInnerHTML={{ __html: data.description }} />
                <div className="space-y-1">
                  <p className="text-sm ">Toko: {data.profile?.store_name}</p>
                  <p className="text-sm">
                    Nomor Toko:
                    <Link
                      href={`https://wa.me/${data.profile?.store_telp}`}
                      className="text-sm hover:underline underline-offset-2 hover:text-blue-600 "
                    >
                      {" "}
                      {data.profile?.store_telp}
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailModal;
