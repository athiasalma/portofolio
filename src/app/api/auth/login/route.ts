import { NextResponse } from "next/server";
import {
  createSessionToken,
  setSessionCookie,
  validateAdminCredentials,
} from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = typeof body.email === "string" ? body.email : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!email || !password) {
      return NextResponse.json(
        { error: "Isi email dan password dulu ya!" },
        { status: 400 }
      );
    }

    const result = validateAdminCredentials(email, password);
    if (!result.valid) {
      return NextResponse.json(
        { error: result.reason || "Kredensial tidak valid." },
        { status: 401 }
      );
    }

    const token = await createSessionToken({
      email: email.trim().toLowerCase(),
      role: "admin",
    });

    await setSessionCookie(token);

    return NextResponse.json({
      success: true,
      message: "Yeay, berhasil masuk! Selamat datang di ruang kontrol aku ✨",
    });
  } catch (error) {
    console.error("[auth/login] Error:", error);
    return NextResponse.json(
      { error: "Waduh, ada kendala pas login. Coba lagi sebentar ya!" },
      { status: 500 }
    );
  }
}
