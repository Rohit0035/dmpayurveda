import React from "react";

import { Col, Container, Row } from "reactstrap";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import ProductCard from "@/components/common/ProductCard";
import products from "@/data/products";

const Bestsellers = () => {
  const bestsellerProducts = products.filter(
    (product) =>
      product.badge === "Bestseller" ||
      product.badge === "Hot Seller"
  );

  return (
    <section
      className="pb-5 pt-0"
      style={{
        background: "#fff",
      }}
    >
      <Container>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h3 className="fw-bold">
              Best sellers
            </h3>
            <p
              className="mb-0 small"

            >
              Our most loved Ayurvedic products
            </p>
          </div>

        </div>
        <Swiper
          modules={[Navigation]}
          navigation={true}
          spaceBetween={10}
          slidesPerView={2}
          breakpoints={{
            576: {
              slidesPerView: 2,
              spaceBetween: 10,
            },

            768: {
              slidesPerView: 2,
              spaceBetween: 10,
            },

            992: {
              slidesPerView: 4,
              spaceBetween: 20,
            },

            1200: {
              slidesPerView: 4,
              spaceBetween: 20,
            },
          }}
        >

          {bestsellerProducts.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductCard product={product} />
            </SwiperSlide>
          ))}

        </Swiper>
      </Container>
    </section>
  );
};

export default Bestsellers;