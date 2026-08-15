"use client";

import React, { useState } from "react";
import {
    Input,
    Button,
    Form,
    FormGroup,
    Label,
    InputGroup,
    InputGroupText,
} from "reactstrap";

import {
    FaMobileAlt,
    FaEnvelope,
} from "react-icons/fa";

const SignIn = ({
    onSignup,
    onVerifyOtp,
}) => {
    const [loginType, setLoginType] = useState("mobile");

    const [form, setForm] = useState({
        mobile: "",
        email: "",
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });

        setError("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (loginType === "mobile") {
            if (!form.mobile) {
                setError(
                    "Please enter your mobile number."
                );
                return;
            }

            if (form.mobile.length < 10) {
                setError(
                    "Please enter a valid mobile number."
                );
                return;
            }
        }

        if (loginType === "email") {
            if (!form.email) {
                setError(
                    "Please enter your email address."
                );
                return;
            }

            if (!form.email.includes("@")) {
                setError(
                    "Please enter a valid email address."
                );
                return;
            }
        }
        onVerifyOtp({
            type: loginType,
            mobile: form.mobile,
            email: form.email,
        });
    };

    return (
        <>
            <div className="text-center mb-4">
                <h4 className="fw-bold mb-2">
                    Welcome Back
                </h4>
                <p className="text-muted small mb-0">
                    Sign in to continue your DMPA Ayurveda journey.
                </p>
            </div>
            <div className="d-flex bg-light rounded-pill p-1 mb-4">
                <button
                    type="button"
                    className={`btn rounded-pill flex-fill ${
                        loginType === "mobile"
                            ? "bg-white shadow-sm"
                            : "bg-light"
                    }`}
                    onClick={() => {
                        setLoginType("mobile");
                        setError("");
                    }}
                >
                    <FaMobileAlt className="me-2" />
                    Mobile
                </button>
                <button
                    type="button"
                    className={`btn rounded-pill flex-fill ${
                        loginType === "email"
                            ? "bg-white shadow-sm"
                            : "bg-light"
                    }`}
                    onClick={() => {
                        setLoginType("email");
                        setError("");
                    }}
                >
                    <FaEnvelope className="me-2" />
                    Email
                </button>
            </div>

            <Form onSubmit={handleSubmit}>
                {loginType === "mobile" && (
                    <FormGroup className="mb-3">
                        <Label className="small fw-semibold">
                            Mobile Number
                        </Label>
                        <InputGroup>
                            <InputGroupText className="bg-white">
                                <FaMobileAlt
                                    size={13}
                                    className="text-muted"
                                />
                            </InputGroupText>
                            <Input
                                type="tel"
                                name="mobile"
                                value={form.mobile}
                                onChange={handleChange}
                                placeholder="Enter your mobile number"
                                className="border-start-0"
                            />
                        </InputGroup>
                    </FormGroup>
                )}
                {loginType === "email" && (
                    <FormGroup className="mb-3">

                        <Label className="small fw-semibold">
                            Email Address
                        </Label>
                        <InputGroup>
                            <InputGroupText className="bg-white">
                                <FaEnvelope
                                    size={13}
                                    className="text-muted"
                                />
                            </InputGroupText>
                            <Input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                className="border-start-0"
                            />
                        </InputGroup>
                    </FormGroup>
                )}
                {error && (
                    <div className="alert alert-danger small py-2">
                        {error}
                    </div>
                )}
                <Button
                    type="submit"
                    color="success"
                    className="w-100 py-2 fw-semibold rounded-pill"
                >
                    Continue with OTP
                </Button>
            </Form>
            <div className="text-center mt-4">
                <span className="text-muted small">
                    Don't have an account?
                </span>
                <button
                    type="button"
                    className="btn btn-link text-success fw-semibold text-decoration-none btn-sm"
                    onClick={onSignup}
                >
                    Create Account
                </button>
            </div>

        </>
    );
};

export default SignIn;