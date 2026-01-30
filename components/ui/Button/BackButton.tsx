"use client";
import { useRouter } from "next/navigation";
import React, { SyntheticEvent } from "react";
import { BsArrowLeft } from "react-icons/bs";

const BackButton = ({ name }: { name: string }) => {
  const router = useRouter();
  const handleBack = (e: SyntheticEvent) => {
    e.preventDefault();
    router.back();
  };
  return (
    <button
      onClick={handleBack}
      className="text-gray-700 text-sm flex items-center gap-2 w-fit "
    >
      <BsArrowLeft size={18} />
      {name}
    </button>
  );
};

export default BackButton;
