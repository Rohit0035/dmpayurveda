"use client";

import ProductList from "@/components/common/ProductList";
import { Container, Row, Col } from "reactstrap";

const BuildYourOwnBox = () => {
    return (
        <>
            <section className="py-5" data-aos="zoom-in">
                <Container>
                    <Row className="mb-3">
                        <Col md="12">
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <div>
                                    <h3 className="fw-bold">
                                        Build Your Own Box
                                    </h3>
                                    <p
                                        className="mb-0 small"
                                    >
                                        build-your-own-box | Fresh Pick
                                    </p>
                                </div>
                            </div>
                        </Col>
                    </Row>

                    <ProductList />

                </Container>
            </section>

        </>
    );
};

export default BuildYourOwnBox;