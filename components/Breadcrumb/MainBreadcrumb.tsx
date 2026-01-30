import Link from "next/link";
import React from "react";

interface Props {
  pageName: string;
  mainPageName: string;
  href:string
}
const MainBreadcrumb = ({ pageName, mainPageName, href }: Props) => {
  return (
    <div>
      <ol className="flex items-center whitespace-nowrap">
        <li className="inline-flex items-center">
          <Link
            className="flex items-center text-sm text-gray-500"
            href={href}
          >
            {mainPageName}
          </Link>
            <span className="mx-2">/</span>
        </li>

        <li
          className="inline-flex items-center text-sm font-semibold text-gray-800 truncate"
          aria-current="page"
        >
          {pageName}
        </li>
      </ol>
      {/* <p className="text-xl font-semibold text-gray-800 hidden lg:block"></p> */}
    </div>
  );
};

export default MainBreadcrumb;
