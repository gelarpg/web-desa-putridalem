import Image from "next/image";
import React from "react";

interface Props {
  className?: string;
  src: any;
  alt: string;
}
export const BaseImage = ({ className, src, alt, }: Props) => {
  return (
    <Image
      width={100}
      height={100}
      className={className}
      src={src || `https://placehold.co/600x400?text=${alt}`}
      alt={alt}
      unoptimized={true}
      onError={(e) => (e.currentTarget.src =  `https://placehold.co/600x400?text=${alt}`)}
    />
  );
};
