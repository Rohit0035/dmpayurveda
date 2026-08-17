"use client";

import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Button,
  Form,
  FormGroup,
  Label,
  Input,
  Progress,
} from "reactstrap";

const reviews = [
  {
    name: "Anita Sharma",
    date: "08/07/2026",
    rating: 4,
    title: "Very happy with the results",
    text: "Oziva ACV moringa tablets have been really helpful for me. I have been using them for some time and I am very happy with the results. The taste is also quite good.",
  },
  {
    name: "Dr. Archana Gupta",
    date: "02/07/2026",
    rating: 5,
    title: "Good diet and wellness guidance",
    text: "The diet plan and yoga guidance were very helpful. I liked that the recommendations were simple to follow and focused on improving my overall lifestyle naturally.",
  },
  {
    name: "Tamishra Mandal",
    date: "28/06/2026",
    rating: 5,
    title: "Great experience",
    text: "Thank you for the wonderful guidance and personalized diet chart. The team was supportive and explained everything clearly throughout the process.",
  },
];

const ratingData = [
  { stars: 5, count: 203, percentage: 81 },
  { stars: 4, count: 49, percentage: 20 },
  { stars: 3, count: 2, percentage: 1 },
  { stars: 2, count: 0, percentage: 0 },
  { stars: 1, count: 0, percentage: 0 },
];

const StarRating = ({ rating, clickable = false, onChange }) => {
  return (
    <div className="d-flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          onClick={() => clickable && onChange(star)}
          className={`fs-5 ${
            clickable ? "cursor-pointer" : ""
          } ${
            star <= rating ? "text-success" : "text-secondary"
          }`}
          style={{
            cursor: clickable ? "pointer" : "default",
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
};

const ReviewAvatar = ({ name }) => {
  const initial = name.charAt(0).toUpperCase();

  return (
    <div
      className="rounded-circle bg-success bg-opacity-10 text-success fw-bold d-flex align-items-center justify-content-center"
      style={{
        width: "48px",
        height: "48px",
        minWidth: "48px",
      }}
    >
      {initial}
    </div>
  );
};

const DmpaCustomerReviews = () => {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [selectedRating, setSelectedRating] = useState(0);

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    name: "",
    email: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log({
      ...formData,
      rating: selectedRating,
    });

    alert("Thank you for sharing your review!");

    setFormData({
      title: "",
      content: "",
      name: "",
      email: "",
    });

    setSelectedRating(0);
    setShowReviewForm(false);
  };

  return (
    <section className="py-5 bg-white">
      <Container>
        <Row className="align-items-center mb-4">
          <Col md="8">
            <div className="mb-2">
              <span className="badge bg-success bg-opacity-10 text-success px-3 py-2 rounded-pill">
                Patient Experiences
              </span>
            </div>

            <h2 className="fw-bold mb-2">
              Customer Reviews
            </h2>

            <p className="text-muted mb-0">
              Real experiences from people who have trusted
              DMPA Ayurveda for their wellness journey.
            </p>
          </Col>

          <Col md="4" className="text-md-end mt-3 mt-md-0">
            <Button
              color="success"
              outline={showReviewForm}
              className="px-4 py-2 rounded-1 fw-semibold"
              onClick={() => setShowReviewForm(!showReviewForm)}
            >
              {showReviewForm ? "Cancel Review" : "Write a Review"}
            </Button>
          </Col>
        </Row>

        <Card className="border-0 shadow-sm mb-5">
          <CardBody className="p-4">
            <Row className="align-items-center">
              <Col
                lg="4"
                className="text-center text-lg-start border-lg-end mb-4 mb-lg-0"
              >
                <div className="display-4 fw-bold text-dark">
                  4.79
                </div>

                <StarRating rating={5} />

                <p className="text-muted mt-2 mb-1">
                  Excellent overall rating
                </p>

                <small className="text-muted">
                  Based on 254 verified reviews
                </small>
              </Col>
              <Col lg="5" className="px-lg-5">
                {ratingData.map((item) => (
                  <div
                    key={item.stars}
                    className="d-flex align-items-center mb-2"
                  >
                    <div
                      className="d-flex align-items-center"
                      style={{ width: "65px" }}
                    >
                      <small className="fw-semibold">
                        {item.stars}
                      </small>

                      <span className="text-success ms-1">
                        ★
                      </span>
                    </div>

                    <Progress
                      value={item.percentage}
                      color="success"
                      className="flex-grow-1"
                      style={{
                        height: "8px",
                        backgroundColor: "#e9ecef",
                      }}
                    />

                    <small
                      className="text-muted text-end ms-3"
                      style={{ width: "35px" }}
                    >
                      {item.count}
                    </small>
                  </div>
                ))}
              </Col>
              <Col lg="3" className="text-center mt-4 mt-lg-0">
                <div className="bg-success bg-opacity-10 rounded-3 p-4">
                  <div className="fs-2 mb-2">💚</div>

                  <h6 className="fw-bold">
                    Share your experience
                  </h6>

                  <p className="small text-muted mb-3">
                    Your feedback helps us serve you better.
                  </p>

                  <Button
                    color="success"
                    size="sm"
                    className="px-4"
                    onClick={() => setShowReviewForm(true)}
                  >
                    Write a Review
                  </Button>
                </div>
              </Col>
            </Row>
          </CardBody>
        </Card>

        {showReviewForm && (
          <Card className="border-0 shadow-sm mb-5">
            <CardBody className="p-4 p-lg-5">
              <Row className="justify-content-center">
                <Col lg="8">
                  <div className="text-center mb-4">
                    <span className="text-success fw-semibold">
                      YOUR EXPERIENCE MATTERS
                    </span>

                    <h3 className="fw-bold mt-2">
                      Write a Review
                    </h3>

                    <p className="text-muted">
                      Tell us about your experience with DMPA
                      Ayurveda.
                    </p>
                  </div>

                  <Form onSubmit={handleSubmit}>
                    <FormGroup className="text-center mb-4">
                      <Label className="fw-semibold d-block">
                        How would you rate your experience?
                      </Label>

                      <div className="d-flex justify-content-center mt-2">
                        <StarRating
                          rating={selectedRating}
                          clickable
                          onChange={setSelectedRating}
                        />
                      </div>

                      {selectedRating > 0 && (
                        <small className="text-success d-block mt-2">
                          {selectedRating === 5
                            ? "Excellent!"
                            : selectedRating === 4
                            ? "Very Good!"
                            : selectedRating === 3
                            ? "Good"
                            : selectedRating === 2
                            ? "Could be better"
                            : "We're sorry to hear that"}
                        </small>
                      )}
                    </FormGroup>

                    <FormGroup>
                      <Label className="fw-semibold">
                        Review Title
                      </Label>

                      <Input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Give your review a title"
                        required
                      />
                    </FormGroup>

                    <FormGroup>
                      <Label className="fw-semibold">
                        Review Content
                      </Label>

                      <Input
                        type="textarea"
                        name="content"
                        value={formData.content}
                        onChange={handleChange}
                        placeholder="Tell us about your experience..."
                        rows="5"
                        required
                      />
                    </FormGroup>

                    <Row>
                      <Col md="6">
                        <FormGroup>
                          <Label className="fw-semibold">
                            Display Name
                          </Label>

                          <Input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your name"
                            required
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
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Your email address"
                            required
                          />
                        </FormGroup>
                      </Col>
                    </Row>

                    <div className="bg-light rounded-3 p-3 mb-4">
                      <small className="text-muted">
                        Your email will not be displayed publicly.
                        It is only used to verify your review if
                        necessary.
                      </small>
                    </div>

                    <div className="d-flex gap-2 justify-content-end">
                      <Button
                        type="button"
                        color="secondary"
                        outline
                        onClick={() => setShowReviewForm(false)}
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        color="success"
                        disabled={selectedRating === 0}
                      >
                        Submit Review
                      </Button>
                    </div>
                  </Form>
                </Col>
              </Row>
            </CardBody>
          </Card>
        )}

        <Row className="align-items-center mb-4">
          <Col>
            <h4 className="fw-bold mb-1">
              What Our Customers Say
            </h4>

            <p className="text-muted mb-0">
              Read genuine experiences from our customers.
            </p>
          </Col>

          <Col xs="auto">
            <span className="badge bg-light text-dark border px-3 py-2">
              254 Reviews
            </span>
          </Col>
        </Row>

        <Row className="g-4">
          {reviews.map((review, index) => (
            <Col key={index} md="6" lg="4">
              <Card className="h-100 border-0 shadow-sm">
                <CardBody className="p-4">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="d-flex align-items-center">
                      <ReviewAvatar name={review.name} />

                      <div className="ms-3">
                        <h6 className="fw-bold mb-1">
                          {review.name}
                        </h6>

                        <small className="text-muted">
                          Verified Customer
                        </small>
                      </div>
                    </div>

                    <small className="text-muted">
                      {review.date}
                    </small>
                  </div>

                  <div className="mb-2">
                    <StarRating rating={review.rating} />
                  </div>

                  <h6 className="fw-bold mt-3 mb-2">
                    {review.title}
                  </h6>

                  <p className="text-muted small lh-lg mb-0">
                    {review.text}
                  </p>

                  <div className="border-top mt-4 pt-3">
                    <small className="text-success fw-semibold">
                      ✓ Verified Purchase
                    </small>
                  </div>
                </CardBody>
              </Card>
            </Col>
          ))}
        </Row>

      </Container>
    </section>
  );
};

export default DmpaCustomerReviews;
