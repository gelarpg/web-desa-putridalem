"use client"
import MainFooter from '@/components/common/MainFooter'
import MainHeader from '@/components/common/MainHeader'
import MainHero from '@/components/features/home/MainHero'
import { useVillage } from '@/context/VillageContext'
import { getVillageProfile, resetVillageProfile } from '@/redux/features/village-profile/villageProfileSlice'
import { AppDispatch, RootState } from '@/redux/store'
import React, { useEffect } from 'react'
import { ReactNode } from "react"
import { useDispatch, useSelector } from 'react-redux'

interface Props {
  children: ReactNode
  pageName?: string
}

const MainLayout = ({ children, pageName }: Props) => {
  const dispatch = useDispatch<AppDispatch>();
  const { village_code } = useVillage();
  const { village_profile, loading } = useSelector(
    (state: RootState) => state.village_profile
  );

  useEffect(() => {
    dispatch(resetVillageProfile())
    dispatch(getVillageProfile({ village_code }));
  }, [dispatch, village_code]);

  const menus = [
    {
      name: "Beranda",
      href: "/"
    },
    {
      name: "Proyek",
      href: "/projects"
    },
    {
      name: "Kegiatan",
      href: "/activities"
    },
    {
      name: "Produk",
      href: "/products"
    },
    {
      name: "Berita",
      href: "/news"
    }
  ]

  return (
    <>
      <MainHeader menus={menus} village_profile={village_profile} village_code={village_code} />
      {pageName === "home" && (
        <MainHero village_profile={village_profile} loading={loading} />
      )}
      {children}
      <MainFooter menus={menus} village_profile={village_profile} />
    </>
  )
}

export default MainLayout