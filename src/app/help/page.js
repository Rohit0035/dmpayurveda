"use client";

import { useState } from "react";

import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Button,
  Accordion,
  AccordionBody,
  AccordionHeader,
  AccordionItem,
} from "reactstrap";

import {
  FaQuestionCircle,
  FaShippingFast,
  FaBoxOpen,
  FaUndo,
  FaLeaf,
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaChevronRight,
} from "react-icons/fa";

const HelpPage = () => {
  const [open, setOpen] = useState("");

  const toggle = (id) => {
    setOpen(open === id ? "" : id);
  };

  return (
    <main>
      {/* Hero */}
      <section className="bg-light py-5">
        <Container>
          <Row className="align-items-center">
            <Col lg="7" md="8">
              <div className="d-flex align-items-center mb-3">
                <FaQuestionCircle className="text-success fs-2 me-3" />

                <h1 className="fw-bold mb-0">
                  How can we help you?
                </h1>
              </div>

              <p className="text-muted fs-5">
                Find answers to your questions about orders, shipping,
                returns, products and Ayurvedic wellness.
              </p>
            </Col>

            <Col lg="5" md="4" className="text-center">
              <FaLeaf className="text-success display-1" />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Help Categories */}
      <section className="py-5">
        <Container>
          <div className="text-center mb-5">
            <h2 className="fw-bold">How can we help?</h2>

            <p className="text-muted">
              Choose a category to find the information you need.
            </p>
          </div>

          <Row className="g-4">
            <Col xs="12" sm="6" lg="3">
              <Card className="h-100 border-0 shadow-sm">
                <CardBody className="text-center p-4">
                  <FaShippingFast className="text-success display-6 mb-3" />

                  <h5 className="fw-bold">Shipping</h5>

                  <p className="text-muted">
                    Track your order and learn about delivery options.
                  </p>

                  <Button color="link" className="text-success">
                    Learn More <FaChevronRight size={12} />
                  </Button>
                </CardBody>
              </Card>
            </Col>

            <Col xs="12" sm="6" lg="3">
              <Card className="h-100 border-0 shadow-sm">
                <CardBody className="text-center p-4">
                  <FaBoxOpen className="text-success display-6 mb-3" />

                  <h5 className="fw-bold">Orders</h5>

                  <p className="text-muted">
                    Get help with orders, payments and order status.
                  </p>

                  <Button color="link" className="text-success">
                    Learn More <FaChevronRight size={12} />
                  </Button>
                </CardBody>
              </Card>
            </Col>

            <Col xs="12" sm="6" lg="3">
              <Card className="h-100 border-0 shadow-sm">
                <CardBody className="text-center p-4">
                  <FaUndo className="text-success display-6 mb-3" />

                  <h5 className="fw-bold">Returns</h5>

                  <p className="text-muted">
                    Learn about returns, refunds and replacements.
                  </p>

                  <Button color="link" className="text-success">
                    Learn More <FaChevronRight size={12} />
                  </Button>
                </CardBody>
              </Card>
            </Col>

            <Col xs="12" sm="6" lg="3">
              <Card className="h-100 border-0 shadow-sm">
                <CardBody className="text-center p-4">
                  <FaLeaf className="text-success display-6 mb-3" />

                  <h5 className="fw-bold">Products</h5>

                  <p className="text-muted">
                    Learn more about our Ayurvedic products and ingredients.
                  </p>

                  <Button color="link" className="text-success">
                    Learn More <FaChevronRight size={12} />
                  </Button>
                </CardBody>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-light py-5">
        <Container>
          <Row className="justify-content-center">
            <Col xs="12" lg="9">
              <div className="text-center mb-4">
                <h2 className="fw-bold">
                  Frequently Asked Questions
                </h2>

                <p className="text-muted">
                  Quick answers to common questions.
                </p>
              </div>

              <Accordion open={open} toggle={toggle}>
                <AccordionItem>
                  <AccordionHeader targetId="1">
                    How can I track my order?
                  </AccordionHeader>

                  <AccordionBody accordionId="1">
                    Once your order has been shipped, you will receive
                    tracking information through your registered contact
                    details.
                  </AccordionBody>
                </AccordionItem>

                <AccordionItem>
                  <AccordionHeader targetId="2">
                    How long does delivery take?
                  </AccordionHeader>

                  <AccordionBody accordionId="2">
                    Delivery time depends on your location and the shipping
                    method selected during checkout.
                  </AccordionBody>
                </AccordionItem>

                <AccordionItem>
                  <AccordionHeader targetId="3">
                    Can I return a product?
                  </AccordionHeader>

                  <AccordionBody accordionId="3">
                    Please review our return policy for eligibility,
                    conditions and applicable timelines.
                  </AccordionBody>
                </AccordionItem>

                <AccordionItem>
                  <AccordionHeader targetId="4">
                    Are your products Ayurvedic?
                  </AccordionHeader>

                  <AccordionBody accordionId="4">
                    Our products are inspired by traditional Ayurvedic
                    wellness practices and natural ingredients.
                  </AccordionBody>
                </AccordionItem>

                <AccordionItem>
                  <AccordionHeader targetId="5">
                    How can I contact customer support?
                  </AccordionHeader>

                  <AccordionBody accordionId="5">
                    You can contact our support team by phone, email or
                    WhatsApp using the options below.
                  </AccordionBody>
                </AccordionItem>
              </Accordion>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Contact */}
      <section className="py-5">
        <Container>
          <div className="text-center mb-5">
            <h2 className="fw-bold">Still need help?</h2>

            <p className="text-muted">
              Our support team is here to assist you.
            </p>
          </div>

          <Row className="g-4">
            <Col xs="12" md="4">
              <Card className="h-100 border-0 shadow-sm">
                <CardBody className="text-center p-4">
                  <FaPhoneAlt className="text-success fs-1 mb-3" />

                  <h5 className="fw-bold">Call Us</h5>

                  <p className="text-muted">
                    Speak directly with our support team.
                  </p>

                  <Button color="success">
                    Call Support
                  </Button>
                </CardBody>
              </Card>
            </Col>

            <Col xs="12" md="4">
              <Card className="h-100 border-0 shadow-sm">
                <CardBody className="text-center p-4">
                  <FaEnvelope className="text-success fs-1 mb-3" />

                  <h5 className="fw-bold">Email Us</h5>

                  <p className="text-muted">
                    Send us your questions by email.
                  </p>

                  <Button color="success">
                    Email Support
                  </Button>
                </CardBody>
              </Card>
            </Col>

            <Col xs="12" md="4">
              <Card className="h-100 border-0 shadow-sm">
                <CardBody className="text-center p-4">
                  <FaWhatsapp className="text-success fs-1 mb-3" />

                  <h5 className="fw-bold">WhatsApp</h5>

                  <p className="text-muted">
                    Chat with our support team on WhatsApp.
                  </p>

                  <Button color="success">
                    WhatsApp Us
                  </Button>
                </CardBody>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Bottom Section */}
      <section className="bg-light py-5">
        <Container>
          <Row className="align-items-center">
            <Col
              md="8"
              className="text-center text-md-start mb-3 mb-md-0"
            >
              <h3 className="fw-bold">
                Explore DMPA Ayurveda
              </h3>

              <p className="text-muted mb-0">
                Discover natural Ayurvedic wellness products for your
                everyday needs.
              </p>
            </Col>

            <Col md="4" className="text-center text-md-end">
              <Button color="success">
                Explore Products
                <FaChevronRight className="ms-2" />
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
    </main>
  );
};

export default HelpPage;