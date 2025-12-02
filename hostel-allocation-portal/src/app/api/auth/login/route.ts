import { db } from "@/db";
import { users } from "@/db/schema";
import { compare } from "bcryptjs";
import { SignJWT } from "jose";
import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { loginSchema } from "@/lib/validations/auth";
import { withErrorHandler } from "@/lib/api-utils/error-handler";

const handler = async (request: Request) => {
  const body = await request.json();
  const { email, password } = loginSchema.parse(body);

  const user = await db.query.users.findFirst({
    where: eq(users.email, email),
  });

  if (!user) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const isPasswordValid = await compare(password, user.password!);

  if (!isPasswordValid) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const secret = new TextEncoder().encode(process.env.JWT_SECRET!);
  const token = await new SignJWT({ id: user.id, role: user.role })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1h")
    .sign(secret);

  const response = NextResponse.json({ message: "Logged in successfully" });
  response.cookies.set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 3600,
    path: "/",
  });

  return response;
};

export const POST = withErrorHandler(handler);
