"use client";

import React from "react";
import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
} from "reactstrap";

import {
    FiDroplet,
    FiCircle,
    FiLayers,
    FiHeart,
} from "react-icons/fi";
import Link from "next/link";

const ProductFormsSection = () => {
    const productForms = [
        {
            title: "Ayurvedic Oils",
            subtitle: "Nourish • Restore • Rejuvenate",
            icon: <FiDroplet />,
            href: "/collections",
            badge: "01",
        },
        {
            title: "Ayurvedic Capsules",
            subtitle: "Simple • Effective • Convenient",
            icon: <FiCircle />,
            href: "/collections",
            badge: "02",
        },
        {
            title: "Herbal Powders",
            subtitle: "Pure • Traditional • Natural",
            icon: <FiLayers />,
            href: "/collections",
            badge: "03",
        },
        {
            title: "Majoon",
            subtitle: "Classical • Herbal • Authentic",
            icon: <FiHeart />,
            href: "/collections",
            badge: "04",
        },
    ];

    return (
        <section className="bg-white py-5">
            <Container>
                <Row className="align-items-end mb-4 mb-lg-3">
                    <Col lg="7">

                        <small className="text-st fw-semibold text-uppercase">
                            Explore Our Collection
                        </small>

                        <h3 className="fw-bold mt-2 mb-3">
                            Wellness in every
                            <span className="text-st">
                                {" "}form.
                            </span>
                        </h3>

                        <p className="text-muted mb-0">
                            Discover our range of traditional Ayurvedic
                            formulations, thoughtfully prepared to fit
                            naturally into your everyday wellness journey.
                        </p>

                    </Col>
                </Row>

                <Row className="g-3 g-lg-4">

                    {productForms.map((item) => (
                        <Col
                            xs="6"
                            sm="6"
                            lg="3"
                            key={item.badge}
                        >
                            <Link href="/collections">
                                <Card
                                    className="border-0 bg-st shadow-sm h-100 overflow-hidden"
                                    data-aos="zoom-in"
                                >
                                    <CardBody className="p-4 d-flex flex-column">
                                        <div className="d-flex justify-content-between align-items-start mb-2">
                                            <div className="bg-white text-st rounded-circle d-flex align-items-center justify-content-center p-3 shadow-sm">
                                                {React.cloneElement(
                                                    item.icon,
                                                    {
                                                        size: 25,
                                                    }
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex-grow-1">
                                            <small className="text-st fw-semibold">
                                                {item.subtitle}
                                            </small>
                                            <h6 className="fw-bold mt-2 mb-0">
                                                {item.title}
                                            </h6>
                                        </div>
                                    </CardBody>
                                </Card>
                            </Link>

                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
};

export default ProductFormsSection;