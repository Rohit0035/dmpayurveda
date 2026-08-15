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
    Row,
    Col,
} from "reactstrap";

import {
    FaUser,
    FaEnvelope,
    FaMobileAlt,
    FaLock,
    FaEye,
    FaEyeSlash,
    FaCheckCircle,
} from "react-icons/fa";

const SignUp = ({
    onSignin,
    onVerifyOtp,
}) => {

    const [form, setForm] = useState({
        name: "",
        email: "",
        mobile: "",
        password: "",
    });

    const [showPassword, setShowPassword] =
        useState(false);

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

        if (!form.name.trim()) {
            setError(
                "Please enter your full name."
            );
            return;
        }

        if (!form.email.trim()) {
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

        if (!form.mobile.trim()) {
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

        if (!form.password) {
            setError(
                "Please create a password."
            );
            return;
        }

        if (form.password.length < 6) {
            setError(
                "Password must be at least 6 characters."
            );
            return;
        }

        // Create account / Send OTP API here

        onVerifyOtp({
            type: "signup",
            ...form,
        });
    };

    return (
        <>
            <div className="text-center mb-4">
                <h4 className="fw-bold mb-2">
                    Begin Your Wellness Journey
                </h4>
                <p className="text-muted small mb-0">
                    Create your account and discover natural wellness.
                </p>
            </div>
            <Form onSubmit={handleSubmit}>
                <Row>
                    <Col md="6">
                        <FormGroup className="mb-3">
                            <Label className="small fw-semibold">
                                Full Name
                            </Label>
                            <InputGroup>
                                <InputGroupText className="bg-white">
                                    <FaUser
                                        size={13}
                                        className="text-muted"
                                    />
                                </InputGroupText>
                                <Input
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    className="border-start-0"
                                />
                            </InputGroup>
                        </FormGroup>
                    </Col>
                    <Col md="6">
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
                                    placeholder="you@example.com"
                                    className="border-start-0"
                                />
                            </InputGroup>
                        </FormGroup>
                    </Col>
                    <Col md="6">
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
                                    placeholder="Enter mobile number"
                                    className="border-start-0"
                                />
                            </InputGroup>
                        </FormGroup>
                    </Col>
                    <Col md="6">
                        <FormGroup className="mb-3">
                            <Label className="small fw-semibold">
                                Password
                            </Label>
                            <InputGroup>
                                <InputGroupText className="bg-white">
                                    <FaLock
                                        size={13}
                                        className="text-muted"
                                    />
                                </InputGroupText>
                                <Input
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    name="password"
                                    value={form.password}
                                    onChange={handleChange}
                                    placeholder="Create a password"
                                    className="border-start-0 border-end-0"
                                />
                                <InputGroupText
                                    className="bg-white"
                                    role="button"
                                    onClick={() =>
                                        setShowPassword(
                                            !showPassword
                                        )
                                    }
                                >
                                    {showPassword ? (
                                        <FaEyeSlash />
                                    ) : (
                                        <FaEye />
                                    )}
                                </InputGroupText>
                            </InputGroup>
                        </FormGroup>
                    </Col>
                </Row>
                <div className="d-flex align-items-start gap-2 mb-3">
                    <FaCheckCircle
                        className="text-success mt-1"
                        size={14}
                    />
                    <span className="small text-muted">
                        By creating an account, you agree
                        to our Terms & Privacy Policy.
                    </span>
                </div>
                {error && (
                    <div className="alert alert-danger small py-2">
                        {error}
                    </div>
                )}
                <Button
                    type="submit"
                    className="w-100 py-2 fw-semibold rounded-pill btn btn-primary"
                >
                    Create Account & Verify
                </Button>
            </Form>
            <div className="text-center mt-4">
                <span className="text-muted small">
                    Already have an account?
                </span>
                <button
                    type="button"
                    className="btn btn-link text-success fw-semibold text-decoration-none btn-sm"
                    onClick={onSignin}
                >
                    Sign In
                </button>
            </div>
        </>
    );
};

export default SignUp;