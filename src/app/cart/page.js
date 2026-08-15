"use client";

import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Button,
  Badge,
  Alert,
  Input,
} from "reactstrap";

import {
  FaTrashAlt,
  FaCheck,
  FaChevronRight,
  FaGift,
  FaMinus,
  FaPlus,
} from "react-icons/fa";

import products from "@/data/products";
import Link from "next/link";

const CartPage = () => {
  const product = products.find((item) => item.id === 1);

  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <Container className="py-5">
        <Alert color="warning">
          Product not found.
        </Alert>
      </Container>
    );
  }

  const productTotal = product.price * quantity;

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const removeProduct = () => {
    console.log("Remove product:", product.id);
  };

  const handleUpgrade = () => {
    console.log("Upgrade product:", product.id);
  };

  const handleApplyOffer = () => {
    console.log("Birthday offer applied");
  };

  const handleAvailableOffers = () => {
    console.log("Available offers");
  };

  const handleEnterAddress = () => {
    console.log("Enter address");
  };

  return (
    <section className="py-4 bg-light">
      <Container>

        {/* ================= CASH ================= */}
        <Row className="mb-4">

          <Col>

            <h3 className="fw-semibold mb-1">
              Cart
            </h3>

            <small className="text-secondary">
              Complete your order by selecting
              your delivery address and payment
              method.
            </small>

          </Col>

        </Row>


        <Row className="g-4">

          {/* =====================================================
            LEFT SIDE
        ===================================================== */}
          <Col lg="7">

            {/* ================= PRODUCT CARD ================= */}
            <Card className="border rounded">

              <CardBody className="p-2">

                <Row className="align-items-start  mb-3">

                  {/* PRODUCT IMAGE */}
                  <Col xs="2">

                    <img
                      src={product.image?.src || product.image}
                      alt={product.name}
                      className="img-fluid"
                      style={{
                        maxHeight: "90px",
                        objectFit: "contain",
                      }}
                    />

                  </Col>


                  {/* PRODUCT DETAILS */}
                  <Col xs="10">

                    <div className="d-flex justify-content-between align-items-start">

                      <h6 className="mb-1 fw-semibold">

                        {product.name},{" "}

                        <span className="fw-normal">
                          {product.packText}
                        </span>

                      </h6>


                      <Button
                        color="link"
                        size="sm"
                        className="p-1 text-secondary"
                        onClick={removeProduct}
                      >
                        <FaTrashAlt size={14} />
                      </Button>

                    </div>


                    {/* ================= BENEFITS ================= */}
                    <div className="d-flex flex-wrap gap-3 small mb-3">

                      <span className="text-success">

                        <FaCheck
                          size={10}
                          className="me-1"
                        />

                        Supports Metabolism

                      </span>


                      <span className="text-success">

                        <FaCheck
                          size={10}
                          className="me-1"
                        />

                        Supports Recovery

                      </span>


                      <span className="text-success">

                        <FaCheck
                          size={10}
                          className="me-1"
                        />

                        Boosts Energy

                      </span>

                    </div>


                    {/* ================= PRICE ================= */}
                    <div className="small mb-2">

                      <span className="text-secondary">
                        MRP:
                      </span>{" "}

                      <del className="text-secondary">
                        ₹{product.mrp.toLocaleString()}
                      </del>{" "}

                      <strong className="text-dark">
                        ₹{product.price.toLocaleString()}
                      </strong>

                    </div>


                    {/* ================= QUANTITY ================= */}
                    <div
                      className="d-flex border rounded overflow-hidden"
                      style={{ width: "100px" }}
                    >

                      <Button
                        color="light"
                        size="sm"
                        className="border-0 rounded-0 px-2"
                        onClick={decreaseQuantity}
                      >
                        <FaMinus size={8} />
                      </Button>


                      <div className="d-flex align-items-center justify-content-center flex-grow-1 small">
                        {quantity}
                      </div>


                      <Button
                        color="light"
                        size="sm"
                        className="border-0 rounded-0 px-2"
                        onClick={increaseQuantity}
                      >
                        <FaPlus size={8} />
                      </Button>

                    </div>

                  </Col>

                </Row>

                <Row className="align-items-start mb-3">

                  {/* PRODUCT IMAGE */}
                  <Col xs="2">

                    <img
                      src={product.image?.src || product.image}
                      alt={product.name}
                      className="img-fluid"
                      style={{
                        maxHeight: "90px",
                        objectFit: "contain",
                      }}
                    />

                  </Col>


                  {/* PRODUCT DETAILS */}
                  <Col xs="10">

                    <div className="d-flex justify-content-between align-items-start">

                      <h6 className="mb-1 fw-semibold">

                        {product.name},{" "}

                        <span className="fw-normal">
                          {product.packText}
                        </span>

                      </h6>


                      <Button
                        color="link"
                        size="sm"
                        className="p-1 text-secondary"
                        onClick={removeProduct}
                      >
                        <FaTrashAlt size={14} />
                      </Button>

                    </div>


                    {/* ================= BENEFITS ================= */}
                    <div className="d-flex flex-wrap gap-3 small mb-3">

                      <span className="text-success">

                        <FaCheck
                          size={10}
                          className="me-1"
                        />

                        Supports Metabolism

                      </span>


                      <span className="text-success">

                        <FaCheck
                          size={10}
                          className="me-1"
                        />

                        Supports Recovery

                      </span>


                      <span className="text-success">

                        <FaCheck
                          size={10}
                          className="me-1"
                        />

                        Boosts Energy

                      </span>

                    </div>


                    {/* ================= PRICE ================= */}
                    <div className="small mb-2">

                      <span className="text-secondary">
                        MRP:
                      </span>{" "}

                      <del className="text-secondary">
                        ₹{product.mrp.toLocaleString()}
                      </del>{" "}

                      <strong className="text-dark">
                        ₹{product.price.toLocaleString()}
                      </strong>

                    </div>


                    {/* ================= QUANTITY ================= */}
                    <div
                      className="d-flex border rounded overflow-hidden"
                      style={{ width: "100px" }}
                    >

                      <Button
                        color="light"
                        size="sm"
                        className="border-0 rounded-0 px-2"
                        onClick={decreaseQuantity}
                      >
                        <FaMinus size={8} />
                      </Button>


                      <div className="d-flex align-items-center justify-content-center flex-grow-1 small">
                        {quantity}
                      </div>


                      <Button
                        color="light"
                        size="sm"
                        className="border-0 rounded-0 px-2"
                        onClick={increaseQuantity}
                      >
                        <FaPlus size={8} />
                      </Button>

                    </div>

                  </Col>

                </Row>


                {/* =====================================================
                  UPGRADE BOX
              ===================================================== */}
                <Alert
                  color="warning"
                  className="mt-3 mb-1 d-flex align-items-center"
                >

                  <div className="me-3 fs-4">
                    👍
                  </div>


                  <div className="flex-grow-1">

                    <div className="mb-1">

                      <Badge
                        color="warning"
                        className="text-dark"
                      >
                        Experts Recommended
                      </Badge>

                    </div>


                    <div className="fw-semibold small">

                      Switch to More Savings{" "}

                      <span className="fw-normal">
                        (3lbs/1.76 x 907 g)
                      </span>

                    </div>


                    <small>
                      555 users upgraded today for better value!
                    </small>

                  </div>


                  <Button
                    className="btn btn-primary btn-sm"
                    onClick={handleUpgrade}
                  >
                    UPGRADE
                  </Button>

                </Alert>

              </CardBody>

            </Card>


            {/* =====================================================
              SPECIAL OFFERS
          ===================================================== */}
            <div className="mt-4">

              <h6 className="fw-semibold mb-3">
                Special Offers
              </h6>


              <Alert
                color="warning"
                className="d-flex align-items-center mb-0"
              >

                <div className="me-3 fs-3">
                  <FaGift />
                </div>


                <div className="flex-grow-1">

                  <div className="fw-bold">

                    Apply the offer to get Birthday Sale
                    FREEBIES worth ₹1,200 + ₹400 OFF

                  </div>


                  <Button
                    className="mt-2 btn btn-primary btn-sm"
                    onClick={handleApplyOffer}
                  >
                    APPLY
                  </Button>

                </div>

              </Alert>

            </div>

          </Col>


          {/* =====================================================
            RIGHT SIDE
        ===================================================== */}
          <Col lg="5">

            {/* ================= TRUST BANNER ================= */}
            <Card className="border-0 bg-light mb-3">

              <CardBody className="py-3">

                <div className="text-center">

                  <div className="fs-5">
                    We are Trusted by
                  </div>

                  <strong className="text-success fs-5">
                    Millions!
                  </strong>

                </div>

              </CardBody>

            </Card>


            {/* ================= AVAILABLE OFFERS ================= */}
            <Button
              color="primary"
              className="w-100 d-flex justify-content-between align-items-center mb-3"
              onClick={handleAvailableOffers}
            >

              <span>

                <FaGift className="me-2" />

                AVAILABLE OFFERS

              </span>

              <FaChevronRight />

            </Button>


            {/* ================= BILL SUMMARY ================= */}
            <Card className="border">

              <div className="border-bottom p-3">

                <h5 className="mb-0">
                  Bill Summary
                </h5>

              </div>


              <CardBody>

                {/* TOTAL MRP */}
                <div className="d-flex justify-content-between mb-2 small">

                  <span>
                    Total MRP
                  </span>

                  <span>
                    ₹{product.mrp.toLocaleString()}
                  </span>

                </div>


                {/* CONSULTATION */}
                <div className="d-flex justify-content-between mb-2 small text-success">

                  <span>
                    1 Month Consultation
                  </span>

                  <span>

                    <del className="text-secondary">
                      ₹1,499
                    </del>{" "}

                    <strong>
                      FREE
                    </strong>

                  </span>

                </div>


                {/* DELIVERY */}
                <div className="d-flex justify-content-between small">

                  <span>
                    Delivery Charges
                  </span>

                  <span>

                    <del className="text-secondary">
                      ₹99
                    </del>{" "}

                    FREE

                  </span>

                </div>

              </CardBody>


              {/* TOTAL */}
              <div className="border-top p-3 d-flex justify-content-between fw-semibold">

                <span>
                  Total
                </span>

                <span>
                  ₹{productTotal.toLocaleString()}
                </span>

              </div>

            </Card>


            {/* ================= ENTER ADDRESS ================= */}
            <Link
               href="/checkout"
              className="w-100 mt-2 py-2 fw-semibold btn btn-primary border-0"
              onClick={handleEnterAddress}
            >
              ENTER ADDRESS
            </Link>


            {/* ================= POLICY ================= */}
            <div className="text-center mt-3 small text-secondary">

              <span className="text-danger ">
                <Link href="/">
                  Refund Policy
                </Link>
              </span>

              ,{" "}

              <span className="text-danger">
                <Link href="/">
                  Terms of Service
                </Link>
              </span>

              {" "}and{" "}
              <span className="text-danger">
                <Link href="/">
                  Privacy Policy
                </Link>
              </span>

              .

            </div>

          </Col>

        </Row>

      </Container>
    </section>

  );
};

export default CartPage;
