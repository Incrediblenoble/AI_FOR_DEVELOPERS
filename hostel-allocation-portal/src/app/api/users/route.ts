import { db } from "@/db";
import { NextResponse } from "next/server";
import { withErrorHandler } from "@/lib/api-utils/error-handler";

const getHandler = async () => {
  const allUsers = await db.query.users.findMany({
    columns: {
      id: true,
      fullName: true,
      email: true,
      role: true,
      createdAt: true,
    },
  });
  return NextResponse.json({ users: allUsers });
};

export const GET = withErrorHandler(getHandler);
