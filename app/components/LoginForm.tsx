"use client";

import React, { useState } from "react";
import { auth } from "../lib/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  User,
} from "firebase/auth";
import { useRouter } from "next/navigation";
import { FirebaseError } from "firebase/app";

export default function LoginForm() {
  const router = useRouter();

  const [mode, setMode] = useState<"login" | "register">("login");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateField = (field: string, value: string): boolean => {
    let valid = true;

    switch (field) {
      case "fullName":
        if (!value.trim()) {
          setErrors((prev) => ({
            ...prev,
            fullName: "Full Name is required.",
          }));
          valid = false;
        } else if (value.trim().length < 3) {
          setErrors((prev) => ({
            ...prev,
            fullName: "Name must be at least 3 characters.",
          }));
          valid = false;
        } else {
          setErrors((prev) => ({ ...prev, fullName: "" }));
        }
        break;

      case "email":
        if (!value.trim()) {
          setErrors((prev) => ({ ...prev, email: "Email is required." }));
          valid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          setErrors((prev) => ({
            ...prev,
            email: "Enter a valid email address.",
          }));
          valid = false;
        } else {
          setErrors((prev) => ({ ...prev, email: "" }));
        }
        break;

      case "password":
        if (!value.trim()) {
          setErrors((prev) => ({ ...prev, password: "Password is required." }));
          valid = false;
        } else if (value.length < 6) {
          setErrors((prev) => ({
            ...prev,
            password: "Password must be at least 6 characters.",
          }));
          valid = false;
        } else {
          setErrors((prev) => ({ ...prev, password: "" }));
        }
        break;
    }

    return valid;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleFocus = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name } = e.target;
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    validateField(name, value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    let valid = true;
    if (mode === "register")
      valid = validateField("fullName", formData.fullName) && valid;
    valid = validateField("email", formData.email) && valid;
    valid = validateField("password", formData.password) && valid;

    if (!valid) return;

    setLoading(true);
    setError(null);

    try {
      if (mode === "login") {
        await signInWithEmailAndPassword(
          auth,
          formData.email,
          formData.password
        );
      } else {
        const userCred = await createUserWithEmailAndPassword(
          auth,
          formData.email,
          formData.password
        );
        await updateProfile(userCred.user as User, {
          displayName: formData.fullName,
        });
      }
      router.push("/home");
    } catch (err) {
      const firebaseError = err as FirebaseError;
      setError(firebaseError.message || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200 w-full max-w-md mx-auto">
      <h2 className="text-2xl font-semibold text-center mb-6">
        {mode === "login" ? "Login" : "Register"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6 relative">
        {mode === "register" && (
          <div className="flex flex-col relative mb-6">
            <label className="text-lg font-medium">Full Name</label>
            <input
              name="fullName"
              className="border rounded-lg px-3 py-2 mt-1 focus:ring focus:ring-blue-300"
              value={formData.fullName}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
              placeholder="Your full name"
            />
            {errors.fullName && (
              <p className="text-red-600 text-sm absolute top-full left-0 mt-1">
                {errors.fullName}
              </p>
            )}
          </div>
        )}

        <div className="flex flex-col relative mb-6">
          <label className="text-lg font-medium">Email</label>
          <input
            name="email"
            className="border rounded-lg px-3 py-2 mt-1 focus:ring focus:ring-blue-300"
            value={formData.email}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder="you@example.com"
            type="email"
          />
          {errors.email && (
            <p className="text-red-600 text-sm absolute top-full left-0 mt-1">
              {errors.email}
            </p>
          )}
        </div>

        <div className="flex flex-col relative mb-6">
          <label className="text-lg font-medium">Password</label>
          <input
            name="password"
            className="border rounded-lg px-3 py-2 mt-1 focus:ring focus:ring-blue-300"
            type="password"
            value={formData.password}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder="min 6 characters"
          />
          {errors.password && (
            <p className="text-red-600 text-sm absolute top-full left-0 mt-1">
              {errors.password}
            </p>
          )}
        </div>

        {error && <p className="text-red-600 text-sm mt-2">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-black font-medium py-2 rounded-lg transition"
        >
          {loading ? "Please wait..." : mode === "login" ? "Login" : "Register"}
        </button>
      </form>

      <div className="text-center mt-4 text-sm">
        {mode === "login" ? (
          <>
            Not registered yet?{" "}
            <button
              className="text-blue-600 hover:underline"
              onClick={() => {
                setMode("register");
                setFormData({ fullName: "", email: "", password: "" });
                setErrors({ fullName: "", email: "", password: "" });
                setError(null);
              }}
            >
              Register
            </button>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <button
              className="text-blue-600 hover:underline"
              onClick={() => {
                setMode("login");
                setFormData({ fullName: "", email: "", password: "" });
                setErrors({ fullName: "", email: "", password: "" });
                setError(null);
              }}
            >
              Login
            </button>
          </>
        )}
      </div>
    </div>
  );
}
