"use client";

import React from "react";
import { Container } from "reactstrap";
import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import sliderimg1 from "@/assets/images/sl-1.jpg";
import sliderimg2 from "@/assets/images/sl-2.jpg";

import mobileSliderimg1 from "@/assets/images/ban-mob1.jpg";
import mobileSliderimg2 from "@/assets/images/ban-mob2.jpg";

import "swiper/css";
import "swiper/css/navigation";
import Link from "next/link";

const HomeHeroSection = () => {
    const banners = [
        {
            id: 1,
            image: sliderimg1,
            mobileImage: mobileSliderimg1,
            alt: "Fights Active Acne",
        },
        {
            id: 2,
            image: sliderimg2,
            mobileImage: mobileSliderimg2,
            alt: "Special Offer",
        },
    ];

    return (
        <section className="py-0">
            <Container fluid className="p-0">

                {/* Desktop Banner */}
                <div className="d-none d-md-block">
                    <Swiper
                        modules={[Navigation]}
                        navigation
                        slidesPerView={1}
                        spaceBetween={0}
                        loop
                    >
                        {banners.map((banner) => (
                            <SwiperSlide key={banner.id}>
                                <Link href="#">
                                    <Image
                                        src={banner.image}
                                        alt={banner.alt}
                                        width={1920}
                                        height={600}
                                        className="w-100 d-block object-fit-cover rouneded-0"
                                        priority={banner.id === 1}
                                    />
                                </Link>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

                {/* Mobile Banner */}
                <div className="d-block d-md-none">
                    <Swiper
                        modules={[Navigation]}
                        navigation
                        slidesPerView={1}
                        spaceBetween={0}
                        loop
                    >
                        {banners.map((banner) => (
                            <SwiperSlide key={banner.id}>
                                <Link href="#">
                                    <Image
                                        src={banner.mobileImage}
                                        alt={banner.alt}
                                        width={768}
                                        height={900}
                                        className="w-100 d-block object-fit-cover rounded-0"
                                        priority={banner.id === 1}
                                    />
                                </Link>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

            </Container>
        </section>
    );
};

export default HomeHeroSection;
