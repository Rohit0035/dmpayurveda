"use client";

import React, { useEffect, useState } from "react";

import {
    Input,
    Button,
    Form,
} from "reactstrap";

import {
    FaArrowLeft,
    FaShieldAlt,
} from "react-icons/fa";

const VerifyOtp = ({
    destination,
    onBack,
    onSuccess,
}) => {

    const [otp, setOtp] = useState([
        "",
        "",
        "",
        "",
        "",
        "",
    ]);

    const [timer, setTimer] = useState(30);

    const [error, setError] =
        useState("");

    const [success, setSuccess] =
        useState("");
    useEffect(() => {

        if (timer <= 0) return;

        const interval = setInterval(() => {
            setTimer(
                (prev) => prev - 1
            );
        }, 1000);

        return () =>
            clearInterval(interval);

    }, [timer]);

    const handleOtpChange = (
        value,
        index
    ) => {

        if (!/^\d*$/.test(value))
            return;

        const newOtp = [...otp];

        newOtp[index] =
            value.slice(-1);

        setOtp(newOtp);
        setError("");

        if (
            value &&
            index < 5
        ) {
            document
                .getElementById(
                    `otp-${index + 1}`
                )
                ?.focus();
        }
    };

    const handleKeyDown = (
        e,
        index
    ) => {

        if (
            e.key === "Backspace" &&
            !otp[index] &&
            index > 0
        ) {
            document
                .getElementById(
                    `otp-${index - 1}`
                )
                ?.focus();
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const code =
            otp.join("");

        if (code.length !== 6) {
            setError(
                "Please enter the complete 6-digit OTP."
            );
            return;
        }
        setSuccess(
            "OTP verified successfully!"
        );

        setTimeout(() => {
            onSuccess();
        }, 800);
    };
    const handleResend = () => {
        if (timer > 0) return;
        setOtp([
            "",
            "",
            "",
            "",
            "",
            "",
        ]);
        setTimer(30);
        setError("");
        setSuccess(
            "A new OTP has been sent."
        );
    };

    return (
        <>
            <button
                type="button"
                className="btn btn-link text-dark text-decoration-none p-0 mb-4"
                onClick={onBack}
            >
                <FaArrowLeft className="me-2" />
                Change details
            </button>
            <div className="text-center mb-4">
                <div
                    className="mx-auto mb-3 rounded-circle bg-success-subtle d-flex align-items-center justify-content-center"
                    style={{
                        width: "64px",
                        height: "64px",
                    }}
                >
                    <FaShieldAlt
                        size={26}
                        className="text-success"
                    />
                </div>
                <h4 className="fw-bold">
                    Verify your OTP
                </h4>
                <p className="text-muted small mb-1">
                    We sent a 6-digit verification code to
                </p>
                <strong>
                    {destination}
                </strong>
            </div>

            <Form onSubmit={handleSubmit}>
                <div className="d-flex justify-content-center gap-2 mb-4">
                    {otp.map(
                        (
                            digit,
                            index
                        ) => (
                            <Input
                                key={index}
                                id={`otp-${index}`}
                                value={digit}
                                maxLength={1}
                                inputMode="numeric"
                                className="text-center fw-bold fs-5"
                                style={{
                                    width: "45px",
                                    height: "50px",
                                }}
                                onChange={(e) =>
                                    handleOtpChange(
                                        e.target.value,
                                        index
                                    )
                                }
                                onKeyDown={(e) =>
                                    handleKeyDown(
                                        e,
                                        index
                                    )
                                }
                            />
                        )
                    )}

                </div>
                {error && (
                    <div className="alert alert-danger small py-2">
                        {error}
                    </div>
                )}
                {success && (
                    <div className="alert alert-success small py-2">
                        {success}
                    </div>
                )}
                <Button
                    type="submit"
                    color="success"
                    className="w-100 py-2 fw-semibold rounded-pill"
                >
                    Verify & Continue
                </Button>
                <div className="text-center mt-4">
                    <span className="text-muted small">
                        Didn't receive the code?
                    </span>
                    <button
                        type="button"
                        className="btn btn-link btn-sm text-success fw-semibold text-decoration-none"
                        disabled={timer > 0}
                        onClick={handleResend}
                    >
                        {timer > 0
                            ? ` Resend in ${timer}s`
                            : " Resend OTP"}
                    </button>
                </div>
            </Form>
        </>
    );
};

export default VerifyOtp;