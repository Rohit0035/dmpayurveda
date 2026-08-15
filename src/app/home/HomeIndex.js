"use client";

import Bestsellers from "@/components/home/Bestsellers";
import HomeAdsBanner from "@/components/home/HomeAdsBanner";
import HomeVideos from "@/components/home/HomeVideos";
import NewLaunches from "@/components/home/NewLaunches";
import WellnessDeals from "@/components/home/WellnessDeals";
import HomeHeroSection from "@/components/HomeHeroSection";


export default function HomeIndex() {
  return (
    <>
      <HomeHeroSection />
      <Bestsellers />
      <WellnessDeals />
      <NewLaunches />
      <HomeAdsBanner />
      <HomeVideos />
    </>
  );
}
