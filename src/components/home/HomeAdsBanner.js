"use client";

import Image from "next/image";
import AdsImage from "@/assets/images/common/ads-banner.png";
import { Container, Col } from "reactstrap";

const HomeAdsBanner = () => {
    return (
        <section className="p-0">
            <Container>
                <Col md="12">
                    <Image
                        src={AdsImage}
                        alt="Advertisement Banner"
                        style={{
                            objectFit: "cover",
                        }}
                        className="w-100 rounded-4"
                    />
                </Col>
            </Container>
        </section>
    );
};

export default HomeAdsBanner;
