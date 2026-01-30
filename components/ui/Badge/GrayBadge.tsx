import React from "react";

interface Props {
  name: any;
}
const GrayBadge = ({ name }: Props) => {
  return (
    <span className="w-fit text-xs text-gray-600 px-2 py-1 rounded-md bg-gray-50">
      {name}
    </span>
  );
};

export default GrayBadge;
