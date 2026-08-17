"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaInstagram,
  FaLeaf,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";
import logo from "@/assets/images/logo.png"

const Footer = () => {
  return (
    <footer
      className="pt-5 pb-3"
      style={{ backgroundColor: "#294F32" }}
    >
      <div className="container">

        {/* ================= TOP FOOTER ================= */}
        <div className="row g-4">

          {/* ================= BRAND / ABOUT ================= */}
          <div className="col-lg-4 col-md-6">
            <div className="pe-lg-4">

              {/* Logo */}
              <Link
                href="/"
                className="d-inline-block mb-3"
              >
                <Image
                  src={logo}
                  alt="DMPA Ayurveda"
                  width={110}
                  height={110}
                  className="img-fluid"
                />
              </Link>

              <h5
                className="fw-bold mb-3"
                style={{ color: "#E6CFB1" }}
              >
                DMPA Ayurveda
              </h5>

              <p
                className="small mb-3"
                style={{ color: "#F3E4CE", lineHeight: "1.8" }}
              >
                Discover the wisdom of Ayurveda with DMPA Ayurveda.
                Experience authentic Ayurvedic care, natural wellness
                solutions, and holistic approaches designed to support
                a healthier and balanced lifestyle.
              </p>

              <p
                className="small mb-2"
                style={{ color: "#F3E4CE" }}
              >
                <FaLeaf
                  className="me-2"
                  style={{ color: "#E6CFB1" }}
                />
                Ancient Wisdom • Natural Healing • Holistic Wellness
              </p>

              {/* Social Media */}
              <div className="d-flex gap-2 mt-4">

                <Link
                  href="#"
                  className="rounded-circle d-flex align-items-center justify-content-center text-decoration-none"
                  style={{
                    width: "38px",
                    height: "38px",
                    backgroundColor: "#E6CFB1",
                    color: "#294F32",
                  }}
                >
                  <FaFacebookF />
                </Link>

                <Link
                  href="#"
                  className="rounded-circle d-flex align-items-center justify-content-center text-decoration-none"
                  style={{
                    width: "38px",
                    height: "38px",
                    backgroundColor: "#E6CFB1",
                    color: "#294F32",
                  }}
                >
                  <FaTwitter />
                </Link>

                <Link
                  href="#"
                  className="rounded-circle d-flex align-items-center justify-content-center text-decoration-none"
                  style={{
                    width: "38px",
                    height: "38px",
                    backgroundColor: "#E6CFB1",
                    color: "#294F32",
                  }}
                >
                  <FaInstagram />
                </Link>

                <Link
                  href="#"
                  className="rounded-circle d-flex align-items-center justify-content-center text-decoration-none"
                  style={{
                    width: "38px",
                    height: "38px",
                    backgroundColor: "#E6CFB1",
                    color: "#294F32",
                  }}
                >
                  <FaYoutube />
                </Link>

                <Link
                  href="#"
                  className="rounded-circle d-flex align-items-center justify-content-center text-decoration-none"
                  style={{
                    width: "38px",
                    height: "38px",
                    backgroundColor: "#E6CFB1",
                    color: "#294F32",
                  }}
                >
                  <FaLinkedinIn />
                </Link>

              </div>
            </div>
          </div>

          {/* ================= QUICK LINKS ================= */}
          <div className="col-lg-2 col-md-6">

            <h6
              className="fw-bold mb-4"
              style={{ color: "#E6CFB1" }}
            >
              Quick Links
            </h6>

            <div className="d-flex flex-column gap-2">

              <Link
                href="/"
                className="small text-decoration-none"
                style={{ color: "#F3E4CE" }}
              >
                <FaArrowRight
                  className="me-2"
                  style={{ fontSize: "10px" }}
                />
                Home
              </Link>

              <Link
                href="/new-launches"
                className="small text-decoration-none"
                style={{ color: "#F3E4CE" }}
              >
                <FaArrowRight
                  className="me-2"
                  style={{ fontSize: "10px" }}
                />
                New Launches
              </Link>

              <Link
                href="/concerns"
                className="small text-decoration-none"
                style={{ color: "#F3E4CE" }}
              >
                <FaArrowRight
                  className="me-2"
                  style={{ fontSize: "10px" }}
                />
                Concerns
              </Link>

              <Link
                href="/offer"
                className="small text-decoration-none"
                style={{ color: "#F3E4CE" }}
              >
                <FaArrowRight
                  className="me-2"
                  style={{ fontSize: "10px" }}
                />
                Offers
              </Link>

              <Link
                href="/build-your-own-box"
                className="small text-decoration-none"
                style={{ color: "#F3E4CE" }}
              >
                <FaArrowRight
                  className="me-2"
                  style={{ fontSize: "10px" }}
                />
                Build Your Box
              </Link>

              <Link
                href="/help"
                className="small text-decoration-none"
                style={{ color: "#F3E4CE" }}
              >
                <FaArrowRight
                  className="me-2"
                  style={{ fontSize: "10px" }}
                />
                Help
              </Link>

            </div>
          </div>

          {/* ================= CATEGORIES ================= */}
          <div className="col-lg-2 col-md-6">

            <h6
              className="fw-bold mb-4"
              style={{ color: "#E6CFB1" }}
            >
              Categories
            </h6>

            <div className="d-flex flex-column gap-2">

              <Link
                href="/collections"
                className="small text-decoration-none"
                style={{ color: "#F3E4CE" }}
              >
                <FaLeaf
                  className="me-2"
                  style={{ fontSize: "11px" }}
                />
                Oil
              </Link>

              <Link
                href="/collections"
                className="small text-decoration-none"
                style={{ color: "#F3E4CE" }}
              >
                <FaLeaf
                  className="me-2"
                  style={{ fontSize: "11px" }}
                />
                Capsule
              </Link>

              <Link
                href="/collections"
                className="small text-decoration-none"
                style={{ color: "#F3E4CE" }}
              >
                <FaLeaf
                  className="me-2"
                  style={{ fontSize: "11px" }}
                />
                Powder
              </Link>

              <Link
                href="/collections"
                className="small text-decoration-none"
                style={{ color: "#F3E4CE" }}
              >
                <FaLeaf
                  className="me-2"
                  style={{ fontSize: "11px" }}
                />
                Majoon
              </Link>

            </div>

            {/* <h6
              className="fw-bold mt-4 mb-3"
              style={{ color: "#E6CFB1" }}
            >
              Wellness
            </h6> */}

            {/* <div className="d-flex flex-column gap-2">

              <Link
                href="/about"
                className="small text-decoration-none"
                style={{ color: "#F3E4CE" }}
              >
                About Ayurveda
              </Link>

              <Link
                href="/blog"
                className="small text-decoration-none"
                style={{ color: "#F3E4CE" }}
              >
                Ayurveda Blog
              </Link>

            </div> */}

          </div>

          {/* ================= CONTACT ================= */}
          <div className="col-lg-4 col-md-6">

            <h6
              className="fw-bold mb-4"
              style={{ color: "#E6CFB1" }}
            >
              Get in Touch
            </h6>

            <p
              className="small d-flex align-items-start mb-3"
              style={{ color: "#F3E4CE" }}
            >
              <FaMapMarkerAlt
                className="me-3 mt-1"
                style={{ color: "#E6CFB1" }}
              />

              <span>
                DMPA Ayurveda
                <br />
                Your trusted destination for
                <br />
                authentic Ayurvedic wellness.
              </span>
            </p>

            <p
              className="small d-flex align-items-center mb-3"
              style={{ color: "#F3E4CE" }}
            >
              <FaPhoneAlt
                className="me-3"
                style={{ color: "#E6CFB1" }}
              />

              <Link
                href="tel:+919999999999"
                className="text-decoration-none"
                style={{ color: "#F3E4CE" }}
              >
                +91 99999 99999
              </Link>
            </p>

            <p
              className="small d-flex align-items-center mb-3"
              style={{ color: "#F3E4CE" }}
            >
              <FaEnvelope
                className="me-3"
                style={{ color: "#E6CFB1" }}
              />

              <Link
                href="mailto:info@dmpaayurveda.com"
                className="text-decoration-none"
                style={{ color: "#F3E4CE" }}
              >
                info@dmpaayurveda.com
              </Link>
            </p>

            {/* Newsletter / CTA */}
            <div
              className="p-3 rounded-3 mt-3"
              style={{ backgroundColor: "#E6CFB1" }}
            >
              <h6
                className="fw-bold mb-1"
                style={{ color: "#294F32" }}
              >
                Begin Your Wellness Journey
              </h6>

              <p
                className="small mb-0"
                style={{ color: "#382011" }}
              >
                Explore natural Ayurvedic solutions for a balanced
                and healthier lifestyle.
              </p>
            </div>

          </div>

        </div>

        {/* ================= DIVIDER ================= */}
        <hr
          className="my-4"
          style={{
            borderColor: "#E6CFB1",
            opacity: 0.35,
          }}
        />

        {/* ================= FOOTER LINKS ================= */}
        <div className="text-center">

          <div className="d-flex flex-wrap justify-content-center gap-3 mb-3">

            {/* <Link
              href="/about"
              className="small text-decoration-none"
              style={{ color: "#F3E4CE" }}
            >
              About Us
            </Link> */}

            <Link
              href="/privacy-policy"
              className="small text-decoration-none"
              style={{ color: "#F3E4CE" }}
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms-conditions"
              className="small text-decoration-none"
              style={{ color: "#F3E4CE" }}
            >
              Terms & Conditions
            </Link>

            <Link
              href="/shipping-policy"
              className="small text-decoration-none"
              style={{ color: "#F3E4CE" }}
            >
              Shipping Policy
            </Link>

            <Link
              href="/refund-policy"
              className="small text-decoration-none"
              style={{ color: "#F3E4CE" }}
            >
              Refund Policy
            </Link>

            <Link
              href="/contact"
              className="small text-decoration-none"
              style={{ color: "#F3E4CE" }}
            >
              Contact Us
            </Link>

          </div>

          {/* ================= COPYRIGHT ================= */}
          <p
            className="small mb-0"
            style={{ color: "#E6CFB1" }}
          >
            © {new Date().getFullYear()} DMPA Ayurveda. All Rights Reserved.
          </p>

          <p
            className="small mt-2 mb-0"
            style={{ color: "#F3E4CE" }}
          >
            Ancient Wisdom • Natural Healing • Holistic Wellness
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;