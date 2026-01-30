"use client";
import { VillageProfile } from "@/lib/types/villageProfileType";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { BaseImage } from "../ui/BaseImage/BaseImage";
import { resetVillageOrgs, getVillageOrg } from "@/redux/features/village-organization/villageOrgSlice";
import { AppDispatch, RootState } from "@/redux/store";
import { useDispatch, useSelector } from "react-redux";

interface Props {
  menus: any[]
  village_profile: VillageProfile | null;
  village_code: number
}
const MainHeader = ({ menus, village_profile, village_code }: Props) => {
  const pathname = usePathname();
  const dispatch = useDispatch<AppDispatch>();
  const { village_organizations, code } = useSelector(
    (state: RootState) => state.village_organization,
  );

  useEffect(() => {
    dispatch(resetVillageOrgs());
    dispatch(
      getVillageOrg({ village_code: village_code, page: 1, limit: 10 }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <header className="flex flex-wrap  md:justify-start md:flex-nowrap z-50 w-full bg-white sticky top-0 h-20">
      <nav className="relative  w-full mx-auto md:flex md:items-center md:justify-between md:gap-6 py-2 sm:px-6 lg:px-12">
        <div className="flex justify-between items-center gap-x-1 ">
          <div className="flex justify-start items-center gap-1 ">
            <BaseImage
              src={village_profile?.village_logo}
              alt="Logo"
              className="w-16 h-16 aspect-square object-contain rounded-lg mx-2"
            />
            {village_profile && (
              <div className="flex flex-col text-gray-900  font-medium capitalize text-sm w-full whitespace-nowrap ">

                <p className="">
                  {village_profile?.village.type} {village_profile?.village.name}
                </p>
                <p className="">
                  Kecamatan {village_profile?.subdistrict.name}
                </p>
                <p className="">
                  {village_profile?.district.name}
                </p>
              </div>
            )}
          </div>
          <button
            type="button"
            className="hs-collapse-toggle md:hidden relative size-9 m-2 flex justify-center items-center font-medium text-sm rounded-lg border  border-gray-200 text-gray-800 hover:bg-gray-100 focus:outline-hidden focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none"
            id="hs-header-base-collapse"
            aria-expanded="false"
            aria-controls="hs-header-base"
            aria-label="Toggle navigation"
            data-hs-collapse="#hs-header-base"
          >
            <HiMenu className="hs-collapse-open:hidden w-6 h-6" />
            <HiX className="hs-collapse-open:block shrink-0 hidden w-6 h-6" />
            <span className="sr-only">Toggle navigation</span>
          </button>
        </div>

        <div
          id="hs-header-base"
          className="hs-collapse hidden overflow-hidden transition-all duration-300 basis-full grow md:block lg:bg-transparent "
          aria-labelledby="hs-header-base-collapse"
        >
          <div className=" overflow-hidden overflow-y-auto max-h-[75vh] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300">
            <div className="py-2 md:py-0  flex flex-col md:flex-row md:items-center gap-0.5 md:gap-1 bg-white px-2 lg:bg-transparent lg:px-0">
              <div className="grow">
                <div className="flex flex-col md:flex-row md:justify-end md:items-center gap-3 md:gap-5">
                  {menus.map((menu, index) => {
                    const isActive =
                      pathname === menu.href || pathname.startsWith(menu.href + "/");

                    return (
                      <Link
                        key={index}
                        href={menu.href}
                        className={`text-sm text-gray-800 hover:text-gray-900 p-2 hover:border-b-2 border-lime-600 ${isActive ? "text-gray-900 border-b-2 border-lime-600 font-semibold" : ""
                          }`}
                        aria-current={isActive ? "page" : undefined}
                      >
                        <span className="block">{menu.name}</span>
                      </Link>
                    );
                  })}
                  {village_code !== 0 && (

                    <div className="hs-dropdown [--strategy:static] md:[--strategy:absolute] [--adaptive:none] [--is-collapse:true] md:[--is-collapse:false] ">
                      <button
                        id="hs-header-base-mega-menu-medium"
                        type="button"
                        className="hs-dropdown-toggle w-full p-2 flex items-center text-sm text-gray-900 rounded-lg focus:outline-hidden focus:bg-gray-100"
                        aria-haspopup="menu"
                        aria-expanded="false"
                        aria-label="Mega Menu"
                      >
                        Struktur Organisasi
                        <svg
                          className="hs-dropdown-open:-rotate-180 md:hs-dropdown-open:rotate-0 duration-300 shrink-0 size-4 ms-auto md:ms-1"
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </button>

                      <div
                        className="hs-dropdown-menu transition-[opacity,margin] duration-[0.1ms] md:duration-[150ms] hs-dropdown-open:opacity-100 opacity-0 relative md:w-[705px] lg:w-96 hidden z-10 top-full end-0 before:absolute before:-top-5 before:start-0 before:w-full before:h-5"
                        role="menu"
                        aria-orientation="vertical"
                        aria-labelledby="hs-header-base-mega-menu-medium"
                      >
                        <div className="md:mx-6 lg:mx-8 md:bg-white md:rounded-lg md:shadow-md">
                          <div className="pt-2 md:pt-0 grid grid-cols-1 md:grid-cols-5 gap-3 md:gap-0">
                            <div className="col-span-6  md:p-3">
                              <div className="grid grid-cols-1 sm:grid-cols-1  gap-3 sm:gap-1">
                                <div>
                                  <div className="flex flex-col">
                                    <div className="py-1 md:px-1 space-y-0.5">
                                      {code === 404 ? (
                                        <>
                                          <span className="p-2 md:px-3 flex items-center text-sm  rounded-lg bg-yellow-100 text-yellow-600">
                                            Oraganisari Belum Ditambahkan
                                          </span>
                                        </>
                                      ) : (
                                        <>
                                          {village_organizations.map((org) => {
                                            return (
                                              <Link
                                                className="p-2 md:px-3 flex items-center text-sm text-gray-800 rounded-lg hover:bg-gray-100 focus:outline-hidden focus:bg-gray-100"
                                                href={`/organizations/${org.id}`}
                                                key={org.id}
                                              >
                                                {org.name}
                                              </Link>
                                            );
                                          })}
                                        </>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <Link
                    href={`https://admindesa.klipaa.id/`}
                    className="text-sm text-white bg-lime-600 focus:outline-none p-2 rounded-lg"
                    aria-current="page"
                    target="_blank"
                  >
                    <span className="block">Kelola Web</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default MainHeader;
