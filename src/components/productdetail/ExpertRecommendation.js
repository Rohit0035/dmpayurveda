"use client";

import {
    FaQuoteLeft,
    FaUserDoctor,
    FaLeaf,
    FaCircleCheck,
    FaStar,
} from "react-icons/fa6";

const ExpertRecommendation = () => {
    const expert = {
        name: "Dr. Ayurveda Expert",
        role: "Ayurvedic Wellness Specialist",
        recommendation:
            "DMPA Ayurveda combines traditional Ayurvedic wisdom with carefully selected natural ingredients. Their wellness products are thoughtfully formulated to support a balanced and healthy lifestyle.",
        image: "",
    };

    return (
        <section className="py-5 bg-light overflow-hidden">
            <div className="container py-lg-5">
                <div
                    className="text-center mb-5"
                    data-aos="zoom-in"
                >
                    <span className="badge rounded-pill bg-success-subtle text-st px-3 py-2 mb-3">
                        TRUSTED WELLNESS
                    </span>

                    <h2 className="display-6 fw-bold text-dark mb-3">
                        Recommended by{" "}
                        <span className="text-st">Experts</span>
                    </h2>

                    <p className="text-secondary mx-auto mb-0" style={{ maxWidth: "650px" }}>
                        Discover why wellness professionals value the natural approach
                        behind DMPA Ayurveda.
                    </p>
                </div>

                <div
                    className="card border-0 shadow-lg rounded-5 overflow-hidden"
                    data-aos="zoom-in"
                >
                    <div className="row g-0 align-items-stretch">

                        <div
                            className="col-lg-4 d-flex align-items-center justify-content-center p-4 p-lg-5"
                            style={{
                                background:
                                    "#294F32",
                            }}
                        >
                            <div className="text-center text-white">

                                <div className="position-relative d-inline-block mb-4">
                                    <div
                                        className="rounded-circle bg-white d-flex align-items-center justify-content-center shadow-lg"
                                        style={{
                                            width: "150px",
                                            height: "150px",
                                            border: "7px solid rgba(255,255,255,0.15)",
                                        }}
                                    >
                                        {expert.image ? (
                                            <img
                                                src={expert.image}
                                                alt={expert.name}
                                                className="rounded-circle w-100 h-100 object-fit-cover"
                                            />
                                        ) : (
                                            <FaUserDoctor
                                                className="text-success"
                                                style={{ fontSize: "65px" }}
                                            />
                                        )}
                                    </div>

                                    <div
                                        className="position-absolute bottom-0 end-0 bg-warning text-dark rounded-circle d-flex align-items-center justify-content-center shadow"
                                        style={{
                                            width: "45px",
                                            height: "45px",
                                        }}
                                    >
                                        <FaCircleCheck />
                                    </div>
                                </div>

                                <h3 className="h4 fw-bold mb-2">
                                    {expert.name}
                                </h3>

                                <p className="text-white-50 mb-3">
                                    {expert.role}
                                </p>

                                <div className="d-flex justify-content-center gap-1 text-warning mb-4">
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                </div>

                                <div className="d-inline-flex align-items-center gap-2 bg-white bg-opacity-10 rounded-pill px-3 py-2">
                                    <FaLeaf />
                                    <small>Ayurvedic Wellness</small>
                                </div>

                            </div>
                        </div>

                        <div className="col-lg-8 bg-white">
                            <div className="p-4 p-md-5 p-lg-5 h-100 d-flex flex-column justify-content-center">

                                <div
                                    className="rounded-4 d-flex align-items-center justify-content-center mb-4"
                                    style={{
                                        width: "65px",
                                        height: "65px",
                                        backgroundColor: "#f5ecdf",
                                        color: "#07534f",
                                    }}
                                >
                                    <FaQuoteLeft className="fs-3" />
                                </div>

                                <blockquote className="mb-4">
                                    <p
                                        className="fw-medium text-dark lh-base mb-0"
                                        style={{ maxWidth: "800px" }}
                                    >
                                        “{expert.recommendation}”
                                    </p>
                                </blockquote>

                                <div className="border-top pt-4 mt-2">
                                    <div className="row g-4">

                                        <div className="col-md-6">
                                            <div className="d-flex align-items-center gap-3">
                                                <div
                                                    className="rounded-circle bg-success-subtle d-flex align-items-center justify-content-center flex-shrink-0"
                                                    style={{
                                                        width: "48px",
                                                        height: "48px",
                                                    }}
                                                >
                                                    <FaLeaf className="text-success" />
                                                </div>

                                                <div>
                                                    <h4 className="h6 fw-bold mb-1">
                                                        Natural Ingredients
                                                    </h4>
                                                    <p className="small text-secondary mb-0">
                                                        Carefully selected Ayurvedic ingredients
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="col-md-6">
                                            <div className="d-flex align-items-center gap-3">
                                                <div
                                                    className="rounded-circle bg-success-subtle d-flex align-items-center justify-content-center flex-shrink-0"
                                                    style={{
                                                        width: "48px",
                                                        height: "48px",
                                                    }}
                                                >
                                                    <FaCircleCheck className="text-success" />
                                                </div>

                                                <div>
                                                    <h4 className="h6 fw-bold mb-1">
                                                        Quality Focused
                                                    </h4>
                                                    <p className="small text-secondary mb-0">
                                                        Made with care for everyday wellness
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default ExpertRecommendation;