"use client";

import { JSX, useEffect, useState } from "react";
import LoginForm from "../components/LoginForm";
import { auth } from "../lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function LoginPage(): JSX.Element {
  const [checking, setChecking] = useState<boolean>(true);
  const router = useRouter();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        // if already logged in, redirect to home
        router.replace("/home");
      } else {
        setChecking(false);
      }
    });
    return () => unsub();
  }, [router]);

  if (checking)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600 text-lg">Checking authentication...</p>
      </div>
    );

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md text-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Babylon Radio</h1>
        <p className="text-gray-600">
          Please register or login using your email and password.
        </p>
      </div>

      <LoginForm />
    </div>
  );
}
