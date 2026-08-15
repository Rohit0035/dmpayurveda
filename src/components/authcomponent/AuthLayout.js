"use client";

import React from "react";
import { Container, Row, Col, Card, CardBody } from "reactstrap";
import { FaLeaf, FaShieldAlt } from "react-icons/fa";

const AuthLayout = ({ children }) => {
    return (
        <div className="bg-st d-flex align-items-center py-4 py-md-4">
            <Container>
                <Row className="justify-content-center">
                    <Col
                        xs="12"
                        sm="12"
                        md="8"
                        lg="6"
                        xl="6"
                    >
                        <Card className="border-0 shadow-sm overflow-hidden rounded-4">


                            <CardBody className="p-4 p-md-4">
                                {children}
                            </CardBody>

                        </Card>

                        <div className="text-center mt-3">
                            <small className="text-muted">
                                <FaShieldAlt className="me-1 text-success" />
                                Your information is secure and protected
                            </small>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default AuthLayout;