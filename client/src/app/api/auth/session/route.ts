
import { NextRequest, NextResponse } from "next/server";
import { adminAuth } from "@/lib/firebase-admin";

export async function POST(request: NextRequest) {
  try {
    const { idToken } = await request.json();

    if (!idToken) {
      return NextResponse.json(
        { error: "認証トークンがありません。" },
        { status: 401 }
      );
    }

    // Firebase IDトークンを検証
    await adminAuth.verifyIdToken(idToken);

    // 5日間有効なセッションCookieを作成
    const expiresIn = 60 * 60 * 24 * 5 * 1000;

    const sessionCookie = await adminAuth.createSessionCookie(
      idToken,
      { expiresIn }
    );

    const response = NextResponse.json({
      message: "認証に成功しました。",
    });

    response.cookies.set("session", sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: expiresIn / 1000,
    });

    return response;

  } catch (error) {
    console.error("認証エラー:", error);

    const message =
      error instanceof Error ? error.message : "不明なエラー";

    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}

// ログアウト処理
export async function DELETE() {
  try {
    const response = NextResponse.json({
      message: "ログアウトしました。",
    });

    // セッションCookieを削除
    response.cookies.set("session", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });

    return response;
  } catch (error) {
    console.error("ログアウトエラー:", error);

    return NextResponse.json(
      { error: "ログアウトに失敗しました。" },
      { status: 500 }
    );
  }
}
