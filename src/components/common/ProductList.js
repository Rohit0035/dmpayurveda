import React from "react";

import { Container } from "reactstrap";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import ProductCard from "@/components/common/ProductCard";
import products from "@/data/products";

const ProductList = () => {
    const bestsellerProducts = products.filter(
        (product) =>
            product.badge === "Bestseller" ||
            product.badge === "Hot Seller"
    );

    return (
        <div>                
                <Swiper
                    modules={[Navigation]}
                    navigation={true}
                    spaceBetween={10}
                    slidesPerView={1}
                    breakpoints={{
                        576: {
                            slidesPerView: 1,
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
        </div>
    );
};

export default ProductList;