import React from "react";

interface Props {
  name: any;
}
const BlueBadge = ({ name }: Props) => {
  return (
    <span className="w-fit text-xs text-blue-600 px-2 py-1 rounded-md bg-blue-50">
      {name}
    </span>
  );
};

export default BlueBadge;
