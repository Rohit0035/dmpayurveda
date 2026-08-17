"use client";

import React from "react";
import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    Form,
    FormGroup,
    Label,
    Input,
    Button,
    Badge,
    Accordion,
    AccordionBody,
    AccordionHeader,
    AccordionItem,
} from "reactstrap";

import {
    FiMail,
    FiPhone,
    FiMapPin,
    FiClock,
    FiSend,
    FiMessageCircle,
    FiArrowRight,
    FiCheckCircle,
    FiHeart,
    FiShield,
    FiHelpCircle,
    FiInstagram,
    FiFacebook,
    FiGlobe,
} from "react-icons/fi";

const ContactUs = () => {
    const [open, setOpen] = React.useState("1");

    const toggle = (id) => {
        setOpen(open === id ? "" : id);
    };

    const contactDetails = [
        {
            icon: <FiPhone />,
            title: "Call Us",
            value: "+91 98765 43210",
            description: "Mon–Sat, 9:00 AM – 6:00 PM",
            href: "tel:+919876543210",
        },
        {
            icon: <FiMail />,
            title: "Email Us",
            value: "support@dmpaayurveda.com",
            description: "We usually reply within 24 hours",
            href: "mailto:support@dmpaayurveda.com",
        },
        {
            icon: <FiMapPin />,
            title: "Visit Us",
            value: "DMPA Ayurveda",
            description: "India",
            href: "#location",
        },
    ];

    const faqs = [
        {
            id: "1",
            question: "How can I track my order?",
            answer:
                "Once your order has been dispatched, you will receive tracking information through your registered email address or mobile number. You can use the tracking details to check your shipment status.",
        },
        {
            id: "2",
            question: "How can I request a return or refund?",
            answer:
                "Please contact our support team with your order number and details of your request. Our team will guide you through the applicable return or refund process.",
        },
        {
            id: "3",
            question: "How long does delivery take?",
            answer:
                "Delivery timelines may vary depending on your location and product availability. You can find the estimated delivery information during checkout or in your order confirmation.",
        },
        {
            id: "4",
            question: "Can I get help choosing a product?",
            answer:
                "Absolutely. Our support team can help you with general product information, usage guidance and order-related questions. For medical concerns, please consult a qualified healthcare professional.",
        },
    ];

    return (
        <div className="bg-light">

            <section className="bg-st text-white py-5">
                <Container>
                    <Row className="align-items-center g-4">

                        <Col lg="7">
                            <Badge
                                color="light"
                                className="text-success rounded-pill px-3 py-2 mb-3"
                            >
                                <FiMessageCircle className="me-2" />
                                WE'RE HERE TO HELP
                            </Badge>

                            <h1 className="fw-bold mb-3 text-dark">
                                Let's connect &
                                <span className="text-st"> talk wellness.</span>
                            </h1>

                            <p className="mb-4">
                                Whether you have a question about our products, your
                                order, shipping or simply want to learn more about
                                Ayurveda, our team is here for you.
                            </p>

                            <div className="d-flex flex-wrap gap-3">
                                <Button
                                    href="#contact-form"
                                    className="text-success fw-semibold  btn btn-primary text-white"
                                >
                                    Send a Message
                                    <FiArrowRight className="ms-2" />
                                </Button>

                                <Button
                                    outline

                                    href="tel:+919876543210"
                                    className="btn btn-primary text-white"
                                >
                                    <FiPhone className="me-2" />
                                    Call Us
                                </Button>
                            </div>
                        </Col>

                        <Col lg="5" className="text-center d-none d-lg-block">
                            <div className="bg-white bg-opacity-10 rounded-circle d-inline-flex p-5">
                                <FiHeart size={130} />
                            </div>
                        </Col>

                    </Row>
                </Container>
            </section>

            <Container className="position-relative py-5">
                <Row className="g-4 mt-lg-n4">

                    {contactDetails.map((item, index) => (
                        <Col md="4" key={index}>
                            <Card className="border-0 shadow-sm h-100">
                                <CardBody className="p-4">

                                    <div className="d-flex align-items-start gap-3">

                                        <div className="bg-success bg-opacity-10 text-success rounded-3 p-3">
                                            {React.cloneElement(item.icon, {
                                                size: 24,
                                            })}
                                        </div>

                                        <div>
                                            <small className="text-success fw-semibold">
                                                {item.title}
                                            </small>

                                            <h5 className="fw-bold mt-1 mb-1">
                                                <a
                                                    href={item.href}
                                                    className="text-dark text-decoration-none"
                                                >
                                                    {item.value}
                                                </a>
                                            </h5>

                                            <small className="text-muted">
                                                {item.description}
                                            </small>
                                        </div>

                                    </div>

                                </CardBody>
                            </Card>
                        </Col>
                    ))}

                </Row>
            </Container>

            {/* ================= MAIN CONTACT AREA ================= */}
            <Container className="py-5">
                <Row className="g-5 align-items-start">

                    {/* FORM */}
                    <Col lg="7" id="contact-form">

                        <div className="mb-4">
                            <Badge
                                className="rounded-pill px-3 py-2 mb-3 bg-success"
                            >
                                GET IN TOUCH
                            </Badge>

                            <h2 className="fw-bold mb-2">
                                We'd love to hear from you.
                            </h2>

                            <p className="text-muted">
                                Fill out the form below and our team will get back to
                                you as soon as possible.
                            </p>
                        </div>

                        <Card className="border-0 shadow-sm">
                            <CardBody className="p-4 p-lg-5">

                                <Form>

                                    <Row className="g-3">

                                        <Col md="6">
                                            <FormGroup>
                                                <Label className="fw-semibold">
                                                    Full Name
                                                </Label>

                                                <Input
                                                    type="text"
                                                    placeholder="Enter your full name"
                                                />
                                            </FormGroup>
                                        </Col>

                                        <Col md="6">
                                            <FormGroup>
                                                <Label className="fw-semibold">
                                                    Email Address
                                                </Label>

                                                <Input
                                                    type="email"
                                                    placeholder="Enter your email"
                                                />
                                            </FormGroup>
                                        </Col>

                                        <Col md="6">
                                            <FormGroup>
                                                <Label className="fw-semibold">
                                                    Phone Number
                                                </Label>

                                                <Input
                                                    type="tel"
                                                    placeholder="Enter your phone number"
                                                />
                                            </FormGroup>
                                        </Col>

                                        <Col md="6">
                                            <FormGroup>
                                                <Label className="fw-semibold">
                                                    Subject
                                                </Label>

                                                <Input
                                                    type="select"
                                                    defaultValue=""
                                                >
                                                    <option value="" disabled>
                                                        Select a subject
                                                    </option>
                                                    <option>Order Support</option>
                                                    <option>Product Information</option>
                                                    <option>Shipping & Delivery</option>
                                                    <option>Returns & Refunds</option>
                                                    <option>General Enquiry</option>
                                                </Input>
                                            </FormGroup>
                                        </Col>

                                        <Col xs="12">
                                            <FormGroup>
                                                <Label className="fw-semibold">
                                                    Message
                                                </Label>

                                                <Input
                                                    type="textarea"
                                                    rows="6"
                                                    placeholder="Tell us how we can help..."
                                                />
                                            </FormGroup>
                                        </Col>

                                        <Col xs="12">

                                            <div className="d-flex align-items-start gap-2 mb-4">
                                                <FiCheckCircle
                                                    className="text-success mt-1 flex-shrink-0"
                                                />

                                                <small className="text-muted">
                                                    Please avoid sharing sensitive medical or
                                                    personal information through this form.
                                                </small>
                                            </div>

                                            <Button

                                                className="tn btn-primary fw-semibold"
                                            >
                                                <FiSend className="me-2" />
                                                Send Message
                                            </Button>

                                        </Col>

                                    </Row>

                                </Form>

                            </CardBody>
                        </Card>

                    </Col>

                    {/* RIGHT SIDE */}
                    <Col lg="5">

                        <Card className="border-0 shadow-sm mb-4">
                            <CardBody className="p-4 p-lg-5">

                                <Badge
                                    color="success"
                                    className="rounded-pill px-3 py-2 mb-3"
                                >
                                    SUPPORT HOURS
                                </Badge>

                                <h4 className="fw-bold mb-3">
                                    When we're available
                                </h4>

                                <div className="d-flex gap-3 mb-3">
                                    <div className="text-success">
                                        <FiClock size={23} />
                                    </div>

                                    <div>
                                        <small className="fw-semibold d-block">
                                            Monday – Saturday
                                        </small>

                                        <small className="text-muted">
                                            9:00 AM – 6:00 PM
                                        </small>
                                    </div>
                                </div>

                                <div className="d-flex gap-3">
                                    <div className="text-success">
                                        <FiClock size={23} />
                                    </div>

                                    <div>
                                        <small className="fw-semibold d-block">
                                            Sunday
                                        </small>

                                        <small className="text-muted">
                                            Closed
                                        </small>
                                    </div>
                                </div>

                                <hr />

                                <small className="text-muted">
                                    We aim to respond to all enquiries within one
                                    business day.
                                </small>

                            </CardBody>
                        </Card>

                        {/* WHATSAPP / QUICK HELP */}
                        <Card className="border-0 shadow-sm bg-success text-white mb-4">
                            <CardBody className="p-4 p-lg-5">

                                <FiMessageCircle size={32} className="mb-3" />

                                <h4 className="fw-bold">
                                    Need a quick answer?
                                </h4>

                                <p className="text-white-50">
                                    For quick questions about your order or products,
                                    reach out to our support team directly.
                                </p>

                                <Button
                                    color="light"
                                    href="https://wa.me/919876543210"
                                    className="text-success fw-semibold"
                                >
                                    <FiMessageCircle className="me-2" />
                                    Chat With Us
                                </Button>

                            </CardBody>
                        </Card>

                    </Col>

                </Row>
            </Container>

            {/* ================= WHY CONTACT US ================= */}
            <section className="bg-white py-5">
                <Container>

                    <Row className="justify-content-center text-center mb-5">
                        <Col lg="7">

                            <Badge
                                color="success"
                                className="rounded-pill px-3 py-2 mb-3"
                            >
                                WHY REACH OUT
                            </Badge>

                            <h2 className="fw-bold">
                                We're more than just customer support.
                            </h2>

                            <p className="text-muted">
                                Our goal is to make every interaction with DMPA
                                Ayurveda simple, helpful and reassuring.
                            </p>

                        </Col>
                    </Row>

                    <Row className="g-4">

                        <Col md="4">
                            <Card className="border-0 bg-light h-100">
                                <CardBody className="p-4 text-center">

                                    <div className="bg-success bg-opacity-10 text-success rounded-circle d-inline-flex p-3 mb-3">
                                        <FiHeart size={28} />
                                    </div>

                                    <h5 className="fw-bold">
                                        Personal Care
                                    </h5>

                                    <p className="text-muted mb-0">
                                        We listen carefully and help you find the right
                                        information for your needs.
                                    </p>

                                </CardBody>
                            </Card>
                        </Col>

                        <Col md="4">
                            <Card className="border-0 bg-light h-100">
                                <CardBody className="p-4 text-center">

                                    <div className="bg-success bg-opacity-10 text-success rounded-circle d-inline-flex p-3 mb-3">
                                        <FiCheckCircle size={28} />
                                    </div>

                                    <h5 className="fw-bold">
                                        Helpful Answers
                                    </h5>

                                    <p className="text-muted mb-0">
                                        From orders to products, we're here to make things
                                        easier for you.
                                    </p>

                                </CardBody>
                            </Card>
                        </Col>

                        <Col md="4">
                            <Card className="border-0 bg-light h-100">
                                <CardBody className="p-4 text-center">

                                    <div className="bg-success bg-opacity-10 text-success rounded-circle d-inline-flex p-3 mb-3">
                                        <FiShield size={28} />
                                    </div>

                                    <h5 className="fw-bold">
                                        Trusted Support
                                    </h5>

                                    <p className="text-muted mb-0">
                                        Your questions and information are treated with
                                        care and respect.
                                    </p>

                                </CardBody>
                            </Card>
                        </Col>

                    </Row>

                </Container>
            </section>

            {/* ================= FAQ ================= */}
            <section className="bg-light py-5">
                <Container>

                    <Row className="justify-content-center">
                        <Col lg="9">

                            <div className="text-center mb-4">

                                <Badge
                                    color="success"
                                    className="rounded-pill px-3 py-2 mb-3"
                                >
                                    <FiHelpCircle className="me-2" />
                                    FREQUENTLY ASKED
                                </Badge>

                                <h2 className="fw-bold">
                                    Have a question?
                                </h2>

                                <p className="text-muted">
                                    Here are some answers to questions our customers
                                    commonly ask.
                                </p>

                            </div>

                            <Card className="border-0 shadow-sm">
                                <CardBody className="p-3 p-md-4">

                                    <Accordion open={open} toggle={toggle}>

                                        {faqs.map((faq) => (
                                            <AccordionItem key={faq.id}>
                                                <AccordionHeader targetId={faq.id}>
                                                    {faq.question}
                                                </AccordionHeader>

                                                <AccordionBody accordionId={faq.id}>
                                                    <small className="text-muted">
                                                        {faq.answer}
                                                    </small>
                                                </AccordionBody>
                                            </AccordionItem>
                                        ))}

                                    </Accordion>

                                </CardBody>
                            </Card>

                        </Col>
                    </Row>

                </Container>
            </section>

        </div>
    );
};

export default ContactUs;