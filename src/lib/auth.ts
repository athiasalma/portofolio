import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

export const SESSION_COOKIE_NAME = "athia_admin_session";
const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7; // 7 hari

export interface AdminSession {
  email: string;
  role: "admin";
}

function getJwtSecret(): Uint8Array {
  const secret =
    process.env.NEXTAUTH_SECRET ||
    process.env.AUTH_SECRET ||
    (process.env.NODE_ENV !== "production"
      ? "athia-portfolio-local-dev-secret-key-32chars"
      : "");

  if (!secret) {
    throw new Error(
      "NEXTAUTH_SECRET belum diatur di environment variables."
    );
  }

  return new TextEncoder().encode(secret);
}

export async function createSessionToken(payload: AdminSession): Promise<string> {
  return new SignJWT({ email: payload.email, role: payload.role })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DURATION_SECONDS}s`)
    .sign(getJwtSecret());
}

export async function verifySessionToken(
  token: string
): Promise<AdminSession | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    if (
      typeof payload.email === "string" &&
      payload.role === "admin"
    ) {
      return { email: payload.email, role: "admin" };
    }
    return null;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export async function setSessionCookie(token: string) {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_DURATION_SECONDS,
  });
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export function validateAdminCredentials(
  email: string,
  password: string
): { valid: boolean; reason?: string } {
  const configuredEmail = (
    process.env.ADMIN_EMAIL || "admin@athia.id"
  ).trim().toLowerCase();
  const configuredPassword =
    process.env.ADMIN_PASSWORD ||
    (process.env.NODE_ENV !== "production" ? "admin123" : "");

  if (!configuredPassword) {
    return {
      valid: false,
      reason:
        "ADMIN_PASSWORD belum diatur di environment variables Vercel.",
    };
  }

  const normalizedInputEmail = email.trim().toLowerCase();
  if (
    normalizedInputEmail === configuredEmail &&
    password === configuredPassword
  ) {
    return { valid: true };
  }

  return {
    valid: false,
    reason: "Email atau password belum pas nih, coba dicek lagi ya!",
  };
}
