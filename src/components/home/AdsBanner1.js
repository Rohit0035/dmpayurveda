"use client";

import Image from "next/image";
import AdsImage from "@/assets/images/common/adsban1.jpg";
import { Container, Col } from "reactstrap";

const AdsBanner1 = () => {
    return (
        <section className="pt-0 pb-5">
            <Container>
                <Col md="12">
                    <Image
                        src={AdsImage}
                        alt="Advertisement Banner"
                        style={{
                            objectFit: "cover",
                        }}
                        className="w-100 rounded-2"
                    />
                </Col>
            </Container>
        </section>
    );
};

export default AdsBanner1;
