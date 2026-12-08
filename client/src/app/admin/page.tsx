
import { Suspense } from "react";
import { connection } from "next/server";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { adminAuth } from "@/lib/firebase-admin";
import AdminClient from "./AdminClient";

export const instant = false;

export default function AdminPage() {
  return (
    <Suspense fallback={<main>認証状態を確認しています...</main>}>
      <AdminPageContent />
    </Suspense>
  );
}

async function AdminPageContent() {
  // リクエスト時に認証処理を実行
  await connection();

  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session")?.value;

  // セッションCookieがなければ404
  if (!sessionCookie) {
    notFound();
  }

  try {
    // Firebase Admin SDKで認証を検証
    const decodedClaims =
      await adminAuth.verifySessionCookie(sessionCookie, true);

    return (
      <AdminClient
        email={decodedClaims.email ?? ""}
      />
    );
  } catch (error) {
    console.error("管理画面の認証エラー:", error);
    notFound();
  }
}
