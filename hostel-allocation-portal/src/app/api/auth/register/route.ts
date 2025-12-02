import { db } from "@/db";
import { users } from "@/db/schema";
import { hash } from "bcryptjs";
import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { registerSchema } from "@/lib/validations/auth";
import { withErrorHandler } from "@/lib/api-utils/error-handler";

const handler = async (request: Request) => {
  const body = await request.json();
  const { fullName, email, password } = registerSchema.parse(body);

  const existingUser = await db.query.users.findFirst({
    where: eq(users.email, email),
  });

  if (existingUser) {
    return NextResponse.json(
      { error: "User already exists" },
      { status: 409 }
    );
  }

  const hashedPassword = await hash(password, 10);

  const newUser = await db
    .insert(users)
    .values({
      fullName,
      email,
      password: hashedPassword,
    })
    .returning({
      id: users.id,
      email: users.email,
      fullName: users.fullName,
    });

  return NextResponse.json({ user: newUser[0] });
};

export const POST = withErrorHandler(handler);
