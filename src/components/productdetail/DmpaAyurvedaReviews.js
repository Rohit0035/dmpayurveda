"use client";

import React from "react";
import { Container, Row, Col, Card, CardBody } from "reactstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const reviews = [
  {
    name: "Priya Sharma",
    initial: "P",
    color: "success",
    rating: 5,
    text: "I had a wonderful experience at DMPA Ayurveda. The treatment was gentle, natural and the team explained everything very clearly. I would definitely recommend their approach.",
  },
  {
    name: "Rahul Mehta",
    initial: "R",
    color: "success",
    rating: 5,
    text: "The doctors took time to understand my concerns before suggesting the treatment. The Ayurvedic therapies and diet guidance were very helpful. The staff is also extremely caring.",
  },
  {
    name: "Ananya Patel",
    initial: "A",
    color: "success",
    rating: 5,
    text: "Really happy with my experience at DMPA Ayurveda. The consultation was detailed and the treatment plan felt completely personalized. Thank you to the entire team.",
  },
  {
    name: "Vikram Singh",
    initial: "V",
    color: "success",
    rating: 4,
    text: "A very peaceful and professional Ayurvedic centre. I especially liked the combination of traditional therapies, lifestyle advice and regular follow-up from the doctors.",
  },
  {
    name: "Neha Joshi",
    initial: "N",
    color: "success",
    rating: 5,
    text: "The environment is calm and welcoming. I received excellent guidance about Ayurveda, food and daily routine. The overall experience at DMPA Ayurveda has been very positive.",
  },
];

const ReviewStars = ({ rating }) => {
  return (
    <div className="text-warning fs-5 mb-3" aria-label={`${rating} out of 5 stars`}>
      {"★".repeat(rating)}
      <span className="text-secondary">
        {"★".repeat(5 - rating)}
      </span>
    </div>
  );
};

const DmpaAyurvedaReviews = () => {
  return (
    <section className="py-5 bg-light" data-aos="zoom-in">
      <Container>
        <Row className="justify-content-center text-center mb-4">
          <Col lg="8">
            <span className="text-success fw-semibold text-uppercase">
              Patient Experiences
            </span>

            <h2 className="display-6 fw-bold mt-2 mb-3">
              What Our Patients Say
            </h2>

            <p className="text-muted mb-0">
              Discover what our patients have experienced through personalized
              Ayurvedic consultations, therapies and wellness guidance at
              DMPA Ayurveda.
            </p>
          </Col>
        </Row>

        <Row className="justify-content-center mb-5">
          <Col md="6" lg="4">
            <Card className="border-0 shadow-sm text-center h-100">
              <CardBody className="py-4">
                <div className="display-4 fw-bold text-dark">4.8</div>

                <ReviewStars rating={5} />

                <p className="small mb-0">
                  Based on 1,200+ patient reviews
                </p>
              </CardBody>
            </Card>
          </Col>
        </Row>
        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
            1200: {
              slidesPerView: 3,
            },
          }}
        >
          {reviews.map((review, index) => (
            <SwiperSlide key={index}>
              <Card className="h-100 border-0 shadow-sm">
                <CardBody className="p-4">
                  {/* User */}
                  <div className="d-flex align-items-center mb-4">
                    <div
                      className={`bg-${review.color} text-white rounded-circle d-flex align-items-center justify-content-center fw-bold`}
                      style={{
                        width: "48px",
                        height: "48px",
                      }}
                    >
                      {review.initial}
                    </div>

                    <div className="ms-3">
                      <h6 className="mb-1 fw-bold">{review.name}</h6>

                      <small className="text-muted">
                        Verified Patient
                      </small>
                    </div>
                  </div>
                  <ReviewStars rating={review.rating} />
                  <p className="text-muted mb-0 lh-lg">
                    “{review.text}”
                  </p>
                </CardBody>
              </Card>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  );
};

export default DmpaAyurvedaReviews;
