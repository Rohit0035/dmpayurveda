"use client";

import Image from "next/image";
import AdsImage from "@/assets/images/common/ads-banner.png";
import { Container, Col } from "reactstrap";

const AdsBanner = () => {
    return (
        <section className="pb-5" data-aos="zoom-in">
            <Container>
                <Col md="12">
                    <Image
                        src={AdsImage}
                        alt="Advertisement Banner"
                        style={{
                            objectFit: "cover",
                            height:"350px"
                        }}
                        className="w-100 rounded-4"
                    />
                </Col>
            </Container>
        </section>
    );
};

export default AdsBanner;
