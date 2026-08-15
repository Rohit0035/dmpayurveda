"use client";

import React, { useState } from "react";

import AuthLayout from "@/components/authcomponent/AuthLayout";
import SignIn from "@/components/authcomponent/SignIn";
import SignUp from "@/components/authcomponent/SignUp";
import VerifyOtp from "@/components/authcomponent/VerifyOtp";

const AuthPage = () => {
    const [screen, setScreen] =
        useState("signin");
    const [authData, setAuthData] =
        useState(null);

    const handleSignin = () => {
        setScreen("signin");
    };
    const handleSignup = () => {
        setScreen("signup");
    };
    const handleVerifyOtp = (data) => {
        setAuthData(data);
        setScreen("otp");
    };

    const handleOtpSuccess = () => {
        console.log(
            "Authentication successful",
            authData
        );

        // Example:
        // router.push("/account");

        setScreen("signin");
    };

    return (
        <AuthLayout>
            {screen === "signin" && (
                <SignIn
                    onSignup={
                        handleSignup
                    }
                    onVerifyOtp={
                        handleVerifyOtp
                    }
                />
            )}
            {screen === "signup" && (
                <SignUp
                    onSignin={
                        handleSignin
                    }
                    onVerifyOtp={
                        handleVerifyOtp
                    }
                />
            )}
            {screen === "otp" && (
                <VerifyOtp
                    destination={
                        authData?.type ===
                        "email"
                            ? authData.email
                            : authData.mobile
                    }
                    onBack={() =>
                        setScreen(
                            authData?.type ===
                            "signup"
                                ? "signup"
                                : "signin"
                        )
                    }
                    onSuccess={
                        handleOtpSuccess
                    }
                />
            )}

        </AuthLayout>
    );
};

export default AuthPage;