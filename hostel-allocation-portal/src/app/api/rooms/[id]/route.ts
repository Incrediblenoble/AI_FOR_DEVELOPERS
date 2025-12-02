import { db } from "@/db";
import { rooms } from "@/db/schema";
import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { roomSchema } from "@/lib/validations/room";
import { idSchema } from "@/lib/validations/params";
import { withErrorHandler } from "@/lib/api-utils/error-handler";

const getHandler = async (
  request: Request,
  { params }: { params: { id: string } }
) => {
  const { id } = idSchema.parse(params);
  const room = await db.query.rooms.findFirst({
    where: eq(rooms.id, parseInt(id)),
  });
  return NextResponse.json({ room });
};

const putHandler = async (
  request: Request,
  { params }: { params: { id: string } }
) => {
  const { id } = idSchema.parse(params);
  const body = await request.json();
  const { roomNumber, type, capacity, price, amenities } =
    roomSchema.partial().parse(body);

  const updatedRoom = await db
    .update(rooms)
    .set({
      roomNumber,
      type,
      capacity,
      price,
      amenities,
    })
    .where(eq(rooms.id, parseInt(id)))
    .returning();

  return NextResponse.json({ room: updatedRoom[0] });
};

const deleteHandler = async (
  request: Request,
  { params }: { params: { id: string } }
) => {
  const { id } = idSchema.parse(params);

  await db.delete(rooms).where(eq(rooms.id, parseInt(id)));

  return NextResponse.json({ message: "Room deleted successfully" });
};

export const GET = withErrorHandler(getHandler);
export const PUT = withErrorHandler(putHandler);
export const DELETE = withErrorHandler(deleteHandler);
