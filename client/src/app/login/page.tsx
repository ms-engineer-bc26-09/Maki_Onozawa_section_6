
"use client";

import { useState } from "react";
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

const handlePasswordReset = async () => {
  if (!email) {
    setError("先にメールアドレスを入力してください。");
    return;
  }

  try {
    await sendPasswordResetEmail(auth, email);
    setError("パスワード再設定メールを送信しました。メールを確認してください。");
  } catch (err) {
    console.error(err);
    setError("メールの送信に失敗しました。登録アドレスを確認してください。");
  }
};

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

  try {
  // Firebaseにログイン
  const userCredential = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );

  // IDトークンを取得
  const idToken = await userCredential.user.getIdToken();

  // サーバー側に認証トークンを送信
  const response = await fetch("/api/auth/session", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ idToken }),
  });

  if (!response.ok) {
    throw new Error("セッションの作成に失敗しました。");
  }

  // 管理画面へ移動（Cookieを確実に反映するため再読み込み）
  window.location.href = "/admin";


    } catch (err) {
      console.error(err);
      setError("メールアドレスまたはパスワードが正しくありません。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#f7f5f2",
      padding: "20px"
    }}>
      <form
        onSubmit={handleLogin}
        style={{
          width: "100%",
          maxWidth: "400px",
          padding: "40px",
          background: "#ffffff",
          borderRadius: "16px",
          boxShadow: "0 4px 20pxgba(0,0,0,0.08)"
        }}
      >
       <h1 style={{
            textAlign: "center",
            marginBottom: "10px",
            color: "#59483f"
        }}>
          Welcome Back
        </h1>

        <p style={{
        textAlign: "center",
        marginBottom: "30px",
        color: "#777"
        }}>
          Maki Portfolio Admin
        </p>

        <label>メールアドレス</label>
        <label style={{ color: "#59483f", fontWeight: "600" }}></label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "12px",
            margin: "10px 0 20px",
            border: "1px solid #ddd",
            borderRadius: "8px"
          }}
        />

        <label>パスワード</label>
        <label style={{ color: "#59483f", fontWeight: "600" }}></label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "12px",
            margin: "10px 0 20px",
            border: "1px solid #ddd",
            borderRadius: "8px"
          }}
        />

        {error && (
          <p style={{ color: "red", fontSize: "14px" }}>
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "14px",
            background: "#d6a99a",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px"
          }}
        >
          {loading ? "ログイン中..." : "ログイン"}
        </button>

<button
  type="button"
  onClick={handlePasswordReset}
  style={{
    width: "100%",
    marginTop: "20px",
    padding: "10px",
    background: "transparent",
    border: "none",
    color: "#80675d",
    cursor: "pointer",
    fontSize: "14px"
  }}
>
  パスワードを忘れた方はこちら
</button>


      </form>
    </main>
  );
}
