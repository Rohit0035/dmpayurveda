"use client";

import AdsBanner from "@/components/productdetail/AdsBanner";
import DmpaAyurvedaReviews from "@/components/productdetail/DmpaAyurvedaReviews";
import DmpaCustomerReviews from "@/components/productdetail/DmpaCustomerReviews";
import ExpertRecommendation from "@/components/productdetail/ExpertRecommendation";
import ProductDetailSection from "@/components/productdetail/ProductDetailSection";
import ProductInfo from "@/components/productdetail/ProductInfo";
import TrustBenefits from "@/components/productdetail/TrustBenefits";
import React from "react";

const ProductDetail = () => {
  return (
    <>
      <ProductDetailSection />
      <ProductInfo />
      <TrustBenefits />
      <ExpertRecommendation />
      <AdsBanner />
      <DmpaAyurvedaReviews />
      <DmpaCustomerReviews />
    </>
  );
};

export default ProductDetail;
