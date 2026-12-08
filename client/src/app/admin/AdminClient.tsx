
"use client";

import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

type Props = {
  email: string;
};

export default function AdminClient({ email }: Props) {
  const handleLogout = async () => {
    try {
      const response = await fetch("/api/auth/session", {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("ログアウトに失敗しました");
      }

      await signOut(auth);
      window.location.href = "/login";
    } catch (error) {
      console.error("ログアウトエラー:", error);
    }
  };

  return (
    <main
      style={{
        padding: "40px",
        minHeight: "100vh",
        background: "#f7f5f2",
        color: "#59483f",
      }}
    >
      <h1 style={{ color: "#59483f" }}>
        Maki Portfolio Admin
      </h1>

      <p style={{ color: "#777", marginTop: "30px" }}>
        ログイン中のユーザー
      </p>

      <p style={{ color: "#59483f" }}>
        {email}
      </p>

      <button
        onClick={handleLogout}
        style={{
          marginTop: "20px",
          padding: "12px 30px",
          background: "#d9a99a",
          color: "#ffffff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        ログアウト
      </button>
    </main>
  );
}
