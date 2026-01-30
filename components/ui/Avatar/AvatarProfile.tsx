"use client";

import Image from "next/image";
import { useState } from "react";

const AvatarProfile = ({ image = "", fullname = "", size = "" }) => {
  const [imgError, setImgError] = useState(false);

  const getInitials = (name = "") => {
    const words = name?.trim().split(" ");
    const first = words[0]?.charAt(0) || "";
    const second = words[1]?.charAt(0) || "";
    return (first + second).toUpperCase();
  };

  const bgColors = [
    "bg-red-400",
    "bg-blue-400",
    "bg-green-400",
    "bg-purple-400",
    "bg-orange-400",
  ];
  const getColor = (name = "") =>
    bgColors[name?.charCodeAt(0) % bgColors.length];
  // Jika tidak ada image atau error → tampilkan inisial
  if (!image || imgError) {
    return (
      <div
        className={`${size} rounded-full aspect-square flex items-center justify-center text-white font-semibold text-xl ${getColor(
          fullname,
        )}`}
      >
        {getInitials(fullname)}
      </div>
    );
  }

  return (
    <Image
      src={image}
      alt="photo_profile"
      width={50}
      height={50}
      className={`${size} rounded-full aspect-square object-cover`}
      unoptimized
      onError={() => setImgError(true)}
    />
  );
};

export default AvatarProfile;
