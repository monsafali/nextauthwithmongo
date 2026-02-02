"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Image from "next/image";

const ProfilePage = () => {
  const router = useRouter();

  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const getMe = async () => {
    try {
      const response = await axios.get("/api/users/getme");
      setUser(response.data.user);
    } catch (error: any) {
      toast.error("Please login first");
      router.push("/login");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getMe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-4 text-center">Profile</h1>

        {user && (
          <div className="space-y-2">
            <p>
              <strong>Username:</strong> {user.username}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Verified:</strong> {user.isVerified ? "✅ Yes" : "❌ No"}
            </p>
            <p>
              <strong>Role:</strong> {user.isAdmin ? "Admin" : "User"}
            </p>
            <Image
              src={user.profileImage}
              alt="Profile"
              width={100}
              height={100}
              className="rounded-full object-cover"
            />

            <p className="text-sm text-gray-500">
              Joined: {new Date(user.createdAt).toLocaleDateString()}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
