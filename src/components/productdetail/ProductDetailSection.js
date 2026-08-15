"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    Button,
    Badge,
} from "reactstrap";

import {
    FaStar,
    FaRegStar,
    FaCheckCircle,
    FaChevronLeft,
    FaChevronRight,
    FaExpand,
    FaMinus,
    FaPlus,
    FaShoppingCart,
    FaBolt,
    FaLeaf,
} from "react-icons/fa";

import { Swiper, SwiperSlide } from "swiper/react";
import { Thumbs, Navigation } from "swiper/modules";

import Lightbox from "yet-another-react-lightbox";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";

import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";

import pro1 from "@/assets/images/common/pro-1.jpg";

const ProductDetailSection = () => {
    const product = {
        id: 1,
        category: "Oil",
        name: "Ayurvedic Hair Growth Oil",
        description: "Helps nourish scalp & strengthen hair*",
        price: 499,
        mrp: 799,
        rating: 4.8,
        badge: "Bestseller",
        packText: "Pack of 1",
        topLabel: "2 Months Pack",

        image: pro1,

        gallery: [
            pro1,
            pro1,
            pro1,
            pro1,
        ],

        flavours: [
            {
                name: "Green Apple",
                icon: "🍏",
            },
            {
                name: "Lemon",
                icon: "🍋",
            },
            {
                name: "Apple",
                icon: "🍎",
            },
            {
                name: "Mango",
                icon: "🥭",
            },
        ],

        packs: [
            {
                name: "Progress Pack",
                months: "2 Months",
                quantity: "2 Bottles",
                price: 899,
                mrp: 1199,
                discount: "25% OFF",
            },
            {
                name: "Starter Pack",
                months: "2 Months",
                quantity: "1 Bottle",
                price: 499,
                mrp: 799,
                discount: "38% OFF",
            },
            {
                name: "Result Pack",
                months: "3 Months",
                quantity: "3 Bottles",
                price: 1299,
                mrp: 1999,
                discount: "35% OFF",
            },
        ],
    };

    const [selectedFlavor, setSelectedFlavor] = useState(
        product.flavours[0]
    );

    const [selectedPack, setSelectedPack] = useState(
        product.packs[1]
    );

    const [quantity, setQuantity] = useState(1);

    const [thumbsSwiper, setThumbsSwiper] = useState(null);

    const [lightboxOpen, setLightboxOpen] = useState(false);

    const [activeImage, setActiveImage] = useState(0);

    const galleryImages = useMemo(
        () =>
            product.gallery.map((image, index) => ({
                src: image.src,
                alt: `${product.name} ${index + 1}`,
            })),
        [product.gallery]
    );

    const discountPercentage = Math.round(
        ((selectedPack.mrp - selectedPack.price) / selectedPack.mrp) * 100
    );

    const totalPrice = selectedPack.price * quantity;

    return (
        <section className="py-5 bg-white">
            <Container>

                <Row className="g-4">

                    {/* ================= LEFT PRODUCT GALLERY ================= */}
                    <Col lg="6" md="6" xs="12">

                        <div className="position-sticky" style={{ top: "80px" }}>

                            {/* Main Image */}
                            <div
                                className="position-relative border rounded-3 overflow-hidden bg-light"
                                style={{
                                    height: "500px",
                                    cursor: "zoom-in",
                                }}
                                onClick={() => setLightboxOpen(true)}
                            >
                                <Image
                                    src={product.gallery[activeImage]}
                                    alt={product.name}
                                    fill
                                    className="object-fit-contain"
                                    priority
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />

                                {/* Badge */}
                                <Badge
                                    color="success"
                                    className="position-absolute top-0 start-0 m-3 px-3 py-2"
                                >
                                    {product.badge}
                                </Badge>

                                {/* Expand */}
                                <Button
                                    color="white"
                                    className="position-absolute top-0 end-0 m-3 border shadow-sm"
                                    style={{
                                        width: "38px",
                                        height: "38px",
                                        padding: 0,
                                    }}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setLightboxOpen(true);
                                    }}
                                >
                                    <FaExpand size={14} />
                                </Button>

                                {/* Navigation arrows */}
                                <Button
                                    color="white"
                                    className="position-absolute top-50 start-0 translate-middle-y ms-2 border shadow-sm rounded-circle"
                                    style={{
                                        width: "34px",
                                        height: "34px",
                                        padding: 0,
                                    }}
                                >
                                    <FaChevronLeft size={12} />
                                </Button>

                                <Button
                                    color="white"
                                    className="position-absolute top-50 end-0 translate-middle-y me-2 border shadow-sm rounded-circle"
                                    style={{
                                        width: "34px",
                                        height: "34px",
                                        padding: 0,
                                    }}
                                >
                                    <FaChevronRight size={12} />
                                </Button>
                            </div>

                            {/* Thumbnail Swiper */}
                            <div className="mt-2">

                                <Swiper
                                    onSwiper={setThumbsSwiper}
                                    modules={[Thumbs]}
                                    spaceBetween={8}
                                    slidesPerView={5}
                                    watchSlidesProgress
                                    breakpoints={{
                                        0: {
                                            slidesPerView: 4,
                                        },
                                        576: {
                                            slidesPerView: 5,
                                        },
                                        768: {
                                            slidesPerView: 6,
                                        },
                                    }}
                                >
                                    {product.gallery.map((image, index) => (
                                        <SwiperSlide key={index}>
                                            <div
                                                className={`border rounded-2 overflow-hidden ${
                                                    activeImage === index
                                                        ? "border-success border-2"
                                                        : ""
                                                }`}
                                                style={{
                                                    height: "75px",
                                                    cursor: "pointer",
                                                }}
                                                onClick={() =>
                                                    setActiveImage(index)
                                                }
                                            >
                                                <Image
                                                    src={image}
                                                    alt={`${product.name} thumbnail ${
                                                        index + 1
                                                    }`}
                                                    width={100}
                                                    height={75}
                                                    className="w-100 h-100 object-fit-contain"
                                                />
                                            </div>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>

                            </div>

                            {/* Offer Banner */}
                            <div className="mt-3">
                                <div
                                    className="rounded-2 overflow-hidden"
                                    style={{
                                        background:
                                            "linear-gradient(90deg,#f7e96b,#f5ee9a)",
                                        minHeight: "70px",
                                    }}
                                >
                                    <div className="p-3 d-flex align-items-center justify-content-between">
                                        <div>
                                            <small className="fw-bold text-success">
                                                SPECIAL OFFER
                                            </small>

                                            <div className="fw-bold">
                                                Buy 1 Get 4 FREE
                                            </div>
                                        </div>

                                        <Badge color="danger">
                                            EXTRA SAVINGS
                                        </Badge>
                                    </div>
                                </div>
                            </div>

                        </div>

                    </Col>

                    {/* ================= RIGHT PRODUCT DETAILS ================= */}
                    <Col lg="6" md="6" xs="12">

                        <div>

                            {/* Top Description */}
                            <div className="mb-2">
                                <small className="text-muted">
                                    {product.category}
                                </small>

                                <h2 className="fw-bold mb-1">
                                    {product.name}
                                </h2>

                                <p className="text-muted mb-2">
                                    {product.description}
                                </p>
                            </div>

                            {/* Safety */}
                            <div
                                className="d-flex align-items-center gap-2 rounded-2 px-2 py-1 mb-3"
                                style={{
                                    backgroundColor: "#edf9e9",
                                    color: "#438c31",
                                    width: "fit-content",
                                    fontSize: "13px",
                                }}
                            >
                                <FaCheckCircle />
                                No side effects* | Clinically tested
                            </div>

                            {/* Rating */}
                            <div className="d-flex align-items-center gap-2 mb-3">

                                <span className="fw-semibold">
                                    {product.rating}
                                </span>

                                <span className="text-warning">
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                </span>

                                <Link
                                    href="#reviews"
                                    className="text-primary small"
                                >
                                    254 Verified Reviews
                                </Link>

                            </div>

                            <hr />

                            {/* Flavor */}
                            <div className="mb-4">

                                <div className="small fw-semibold mb-2">
                                    Flavor:{" "}
                                    <span className="fw-normal">
                                        {selectedFlavor.name}
                                    </span>
                                </div>

                                <div className="d-flex flex-wrap gap-2">

                                    {product.flavours.map((flavour) => (
                                        <Button
                                            key={flavour.name}
                                            color="light"
                                            outline={
                                                selectedFlavor.name ===
                                                flavour.name
                                            }
                                            className={`rounded-pill px-3 py-2 ${
                                                selectedFlavor.name ===
                                                flavour.name
                                                    ? "border-success text-dark"
                                                    : "border"
                                            }`}
                                            onClick={() =>
                                                setSelectedFlavor(flavour)
                                            }
                                        >
                                            <span className="me-1">
                                                {flavour.icon}
                                            </span>

                                            {flavour.name}
                                        </Button>
                                    ))}

                                </div>

                            </div>

                            {/* Benefits */}
                            <div
                                className="rounded-2 px-3 py-2 mb-4"
                                style={{
                                    backgroundColor: "#f5fbf0",
                                }}
                            >
                                <small>
                                    <FaLeaf className="text-success me-2" />
                                    Warm blend of Ayurvedic herbs with
                                    nourishing ingredients
                                </small>
                            </div>

                            {/* Packs */}
                            <div className="mb-3">

                                <div className="small fw-semibold mb-2">
                                    Select Pack
                                </div>

                                <Row className="g-2">

                                    {product.packs.map((pack) => {
                                        const isSelected =
                                            selectedPack.name === pack.name;

                                        return (
                                            <Col
                                                xs="4"
                                                key={pack.name}
                                            >
                                                <Card
                                                    className={`h-100 ${
                                                        isSelected
                                                            ? "border-success"
                                                            : ""
                                                    }`}
                                                    style={{
                                                        cursor: "pointer",
                                                        borderWidth: isSelected
                                                            ? "2px"
                                                            : "1px",
                                                    }}
                                                    onClick={() =>
                                                        setSelectedPack(pack)
                                                    }
                                                >
                                                    <CardBody className="p-2">

                                                        <div className="text-center">

                                                            <div
                                                                className="bg-light rounded-2 mb-2 d-flex align-items-center justify-content-center"
                                                                style={{
                                                                    height: "75px",
                                                                }}
                                                            >
                                                                <Image
                                                                    src={
                                                                        product.image
                                                                    }
                                                                    alt={
                                                                        pack.name
                                                                    }
                                                                    width={80}
                                                                    height={70}
                                                                    className="object-fit-contain"
                                                                />
                                                            </div>

                                                            <div className="fw-semibold small">
                                                                {pack.name}
                                                            </div>

                                                            <div className="text-muted small">
                                                                {pack.quantity}
                                                            </div>

                                                            <div className="small text-muted mt-2">
                                                                <del>
                                                                    ₹
                                                                    {pack.mrp}
                                                                </del>
                                                            </div>

                                                            <div className="fw-bold">
                                                                ₹
                                                                {pack.price}
                                                            </div>

                                                            <Badge
                                                                color="success"
                                                                className="mt-1"
                                                            >
                                                                {
                                                                    pack.discount
                                                                }
                                                            </Badge>

                                                        </div>

                                                    </CardBody>
                                                </Card>
                                            </Col>
                                        );
                                    })}

                                </Row>

                            </div>

                            <small className="text-muted">
                                *MRP inclusive of all taxes
                            </small>

                            <hr />

                            {/* Included With Purchase */}
                            <div className="mb-4">

                                <h5 className="mb-1">
                                    What's included with your purchase
                                </h5>

                                <small className="text-muted">
                                    Free Experts Consultation + Personalized
                                    Diet Plan
                                </small>

                                <div className="mt-3">

                                    <div className="d-flex align-items-center border-bottom py-2">

                                        <div
                                            className="bg-light rounded-2 me-3 d-flex align-items-center justify-content-center"
                                            style={{
                                                width: "48px",
                                                height: "48px",
                                            }}
                                        >
                                            <Image
                                                src={product.image}
                                                alt="Product"
                                                width={40}
                                                height={40}
                                                className="object-fit-contain"
                                            />
                                        </div>

                                        <div className="flex-grow-1">
                                            <div className="small fw-semibold">
                                                {selectedFlavor.name} /{" "}
                                                {selectedPack.name}
                                            </div>

                                            <small className="text-muted">
                                                {selectedPack.quantity}
                                            </small>
                                        </div>

                                        <div className="fw-bold small">
                                            ₹{selectedPack.price}
                                        </div>

                                    </div>

                                    <div className="d-flex align-items-center border-bottom py-2">

                                        <div
                                            className="rounded-2 me-3 d-flex align-items-center justify-content-center"
                                            style={{
                                                width: "48px",
                                                height: "48px",
                                                backgroundColor: "#edf8eb",
                                            }}
                                        >
                                            <FaLeaf className="text-success" />
                                        </div>

                                        <div className="flex-grow-1">
                                            <div className="small fw-semibold">
                                                1 Month Consultation
                                            </div>

                                            <small className="text-muted">
                                                Expert consultation
                                            </small>
                                        </div>

                                        <div className="fw-bold text-success">
                                            FREE
                                        </div>

                                    </div>

                                    <div className="d-flex align-items-center py-2">

                                        <div
                                            className="rounded-2 me-3 d-flex align-items-center justify-content-center"
                                            style={{
                                                width: "48px",
                                                height: "48px",
                                                backgroundColor: "#edf8eb",
                                            }}
                                        >
                                            <FaCheckCircle className="text-success" />
                                        </div>

                                        <div className="flex-grow-1">
                                            <div className="small fw-semibold">
                                                Personalized Diet Plan
                                            </div>

                                            <small className="text-muted">
                                                Customized for you
                                            </small>
                                        </div>

                                        <div className="fw-bold text-success">
                                            FREE
                                        </div>

                                    </div>

                                </div>

                            </div>

                            {/* Price Summary */}
                            <div
                                className="rounded-3 p-3 mb-3"
                                style={{
                                    background:
                                        "linear-gradient(135deg,#eef8e9,#dff2d8)",
                                }}
                            >

                                <div className="d-flex justify-content-between mb-2">
                                    <span className="small">
                                        Total Value
                                    </span>

                                    <del className="small text-muted">
                                        ₹
                                        {selectedPack.mrp * quantity}
                                    </del>
                                </div>

                                <div className="d-flex justify-content-between align-items-center">

                                    <span className="fw-bold">
                                        You pay only
                                    </span>

                                    <span className="fs-4 fw-bold text-success">
                                        ₹{totalPrice}
                                    </span>

                                </div>

                                <div className="small text-success mt-1">
                                    You save ₹
                                    {(selectedPack.mrp -
                                        selectedPack.price) *
                                        quantity}{" "}
                                    ({discountPercentage}%)
                                </div>

                            </div>

                            {/* Quantity + Cart */}
                            <div className="d-flex gap-2 mb-3">

                                <div
                                    className="d-flex align-items-center border rounded-2"
                                    style={{
                                        height: "48px",
                                    }}
                                >
                                    <Button
                                        color="white"
                                        className="border-0"
                                        onClick={() =>
                                            setQuantity(
                                                Math.max(1, quantity - 1)
                                            )
                                        }
                                    >
                                        <FaMinus size={11} />
                                    </Button>

                                    <span className="px-2 fw-bold">
                                        {quantity}
                                    </span>

                                    <Button
                                        color="white"
                                        className="border-0"
                                        onClick={() =>
                                            setQuantity(quantity + 1)
                                        }
                                    >
                                        <FaPlus size={11} />
                                    </Button>
                                </div>

                                <Button
                                    color="success"
                                    className="flex-grow-1 fw-bold"
                                    style={{
                                        height: "48px",
                                    }}
                                >
                                    <FaShoppingCart className="me-2" />
                                    Add to Cart
                                </Button>

                                <Button
                                    color="warning"
                                    className="fw-bold px-4"
                                    style={{
                                        height: "48px",
                                    }}
                                >
                                    <FaBolt className="me-2" />
                                    Buy Now
                                </Button>

                            </div>

                            {/* Bottom Trust */}
                            <div className="d-flex flex-wrap gap-3 text-muted small">

                                <span>
                                    <FaCheckCircle className="text-success me-1" />
                                    Secure Payment
                                </span>

                                <span>
                                    <FaCheckCircle className="text-success me-1" />
                                    Easy Returns
                                </span>

                                <span>
                                    <FaCheckCircle className="text-success me-1" />
                                    Fast Delivery
                                </span>

                            </div>

                        </div>

                    </Col>

                </Row>

            </Container>

            {/* ================= LIGHTBOX ================= */}
            <Lightbox
                open={lightboxOpen}
                close={() => setLightboxOpen(false)}
                index={activeImage}
                slides={galleryImages}
                plugins={[Thumbnails, Zoom]}
                thumbnails={{
                    position: "bottom",
                    width: 100,
                    height: 70,
                    border: 1,
                    borderRadius: 4,
                    padding: 2,
                    gap: 8,
                }}
                on={{
                    view: ({ index }) => setActiveImage(index),
                }}
            />
        </section>
    );
};

export default ProductDetailSection;
