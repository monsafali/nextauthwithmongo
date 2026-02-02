"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";


const SignUpPage = () => {
    const router = useRouter();
  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [buttonDisable, setButtonDisable] = useState(true);
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<string>("");


  // Enable button only if all fields filled
  useEffect(() => {
    const { username, email, password } = user;
    setButtonDisable(!(username && email && password));
  }, [user]);

 const onSignup = async () => {
   try {
     setLoading(true);

     await axios.post("/api/users/signup", {
       ...user,
       image,
     });

     toast.success("Signup successful! Check email for OTP");
     router.push("/verifyemail");
   } catch (error: any) {
     toast.error(error.response?.data?.error || "Signup failed");
   } finally {
     setLoading(false);
   }
 };



  const handleImageChange = (e: any) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result as string);
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-center mb-6">
          {loading ? "Creating account..." : "Create Account"}
        </h1>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Username"
            value={user.username}
            onChange={(e) => setUser({ ...user, username: e.target.value })}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring"
          />

          <input
            type="email"
            placeholder="Email"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring"
          />

          <input
            type="password"
            placeholder="Password"
            value={user.password}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring"
          />

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full"
          />

          <button
            onClick={onSignup}
            disabled={buttonDisable || loading}
            className={`w-full py-2 rounded-md text-white font-semibold transition
              ${
                buttonDisable || loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-black hover:bg-gray-800"
              }`}
          >
            {loading ? "Please wait..." : "Sign Up"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
