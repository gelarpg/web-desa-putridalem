import { VillageProfile } from "@/lib/types/villageProfileType";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { BaseImage } from "../ui/BaseImage/BaseImage";

interface Props {
    menus: any[]
    village_profile: VillageProfile | null;
}
const MainFooter = ({ menus, village_profile }: Props) => {

    const contact = [
        {
            name: "Email",
            content: village_profile?.email,
            url: `https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=${village_profile?.email},News&body=Hallo ${village_profile?.village?.name}`,
        },
        {
            name: "Telepon",
            content:
                village_profile?.telephone === "null"
                    ? "-"
                    : village_profile?.telephone,
            url: `https://api.whatsapp.com/send?phone=${village_profile?.telephone}&text=Hallo ${village_profile?.village?.name}`,
        },
        {
            name: "Alamat",
            content: village_profile?.village_address,
            url: `https://www.google.com/maps/search/?api=1&query=${village_profile?.village_address}`,
        },
    ];
    return (
        <footer className="mt-auto bg-lime-800 w-full">
            <div className="mt-auto w-full max-w-[100rem] py-10 px-4 sm:px-6 lg:px-8 lg:pt-20 mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-5 gap-6">
                    <div className="col-span-full lg:col-span-2 text-lg font-semibold text-white capitalize flex justify-start items-start gap-2">
                        <BaseImage
                            src={village_profile?.village_logo}
                            alt="Logo"
                            className="w-20 h-20 object-contain rounded-lg aspect-auto"
                        />
                        {village_profile && (
                            <div className="flex flex-col font-semibold capitalize ">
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

                    <div className="col-span-1">
                        <h4 className="font-semibold text-gray-100">Lainnya</h4>
                        <div className=" grid space-y-3">
                            {menus.map((menu, index) => (
                                <Link
                                    key={index}
                                    className="inline-flex gap-x-2 w-fit text-white hover:text-gray-700 focus:outline-none focus:text-gray-700"
                                    href={menu.href}
                                >
                                    {menu.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                    <div className="col-span-full lg:col-span-2 ">
                        <h4 className="font-semibold text-gray-100">Hubungi</h4>
                        <div className="flex flex-col gap-y-4">
                            {contact.map((item, index) => (
                                <Link
                                    key={index}
                                    className="inline-flex gap-x-2 text-white hover:text-gray-700 focus:outline-none focus:text-gray-700"
                                    href={item.url}
                                >
                                    {item.content}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
                <hr className="mt-10 border-t border-gray-200" />
                <div className="mt-5 sm:mt-7 grid gap-y-2 sm:gap-y-0 sm:flex sm:justify-between sm:items-center ">
                    <div className="flex flex-col space-y-2">
                        <p className="text-sm text-white">© {new Date().getFullYear()} All rights reserved.</p>
                        <Link href={'https://klipaa.id'} className="text-xs text-white" target="_blank">Dibuat oleh klipaa.id</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default MainFooter;
