import HotNewsFeed from "@/components/features/home/HotNewsFeed";
import NewPostFeed from "@/components/features/home/NewPostFeed";
import NewProductFeed from "@/components/features/home/NewProductFeed";
import NewVillageProject from "@/components/features/home/NewVillageProject";
import VillageProfileFeed from "@/components/features/home/VillageProfileFeed";
import MainLayout from "@/layout/MainLayout";
import React from "react";


export default async function Page() {
  return (
    <MainLayout pageName="home">
      <div className="bg-[url('/assets/bg-hero.png')] bg-cover bg-no-repeat ">
        <VillageProfileFeed />
        <NewVillageProject />
        <HotNewsFeed />
        <NewProductFeed />
        <NewPostFeed />
      </div>
    </MainLayout>
  );
}
