"use client";
import { signIn } from "next-auth/react";

export default function Login() {
  return (
    <div className="card">
      <h2 className="title">Welcome Back 👋</h2>
      <p className="subtitle">
        Sign in securely using your Google account
      </p>

     <button
  className="button google-btn"
  onClick={() =>
    signIn("google", {
      callbackUrl: "/dashboard",
      prompt: "select_account",
    })
  }
>
  Sign in with Google
</button>
    </div>
  );
}