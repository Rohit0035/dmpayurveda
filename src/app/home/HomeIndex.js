"use client";

import AdsBanner1 from "@/components/home/AdsBanner1";
import AdsBanner2 from "@/components/home/AdsBanner2";
import Bestsellers from "@/components/home/Bestsellers";
import HomeAdsBanner from "@/components/home/HomeAdsBanner";
import HomeVideos from "@/components/home/HomeVideos";
import NewLaunches from "@/components/home/NewLaunches";
import ProductFormsSection from "@/components/home/ProductFormsSection";
import WellnessDeals from "@/components/home/WellnessDeals";
import HomeHeroSection from "@/components/HomeHeroSection";


export default function HomeIndex() {
  return (
    <>
      <HomeHeroSection />
      <ProductFormsSection/>
      <Bestsellers />
      <AdsBanner1/>
      <WellnessDeals />
      <AdsBanner2/>
      <NewLaunches />
      <HomeAdsBanner />
      <HomeVideos />
    </>
  );
}
