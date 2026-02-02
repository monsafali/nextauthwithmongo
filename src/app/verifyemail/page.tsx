"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter, useSearchParams } from "next/navigation";

const Verifyemail = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const emailFromQuery = searchParams.get("email") || "";

  const [email, setEmail] = useState(emailFromQuery);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [buttonDisable, setButtonDisable] = useState(true);

  // Enable button only if fields filled
  useEffect(() => {
    setButtonDisable(!(email && otp));
  }, [email, otp]);

  const verifyOtp = async () => {
    try {
      setLoading(true);

      const response = await axios.post("/api/users/verify-otp", { email, otp });

      toast.success("Email verified successfully 🎉");
      console.log("Verify Success:", response.data);

      // redirect to login
      router.push("/login");
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-center mb-6">Verify Email</h1>

        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            disabled={!!emailFromQuery}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring disabled:bg-gray-100"
          />

          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            maxLength={6}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring tracking-widest text-center"
          />

          <button
            onClick={verifyOtp}
            disabled={buttonDisable || loading}
            className={`w-full py-2 rounded-md text-white font-semibold transition
              ${
                buttonDisable || loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-black hover:bg-gray-800"
              }`}
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </div>

        <p className="text-sm text-center mt-4 text-gray-600">
          Check your email inbox (and spam) for the OTP 📧
        </p>
      </div>
    </div>
  );
};

export default Verifyemail;
