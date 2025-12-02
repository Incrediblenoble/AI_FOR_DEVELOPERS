import { db } from "@/db";
import { rooms } from "@/db/schema";
import { NextResponse } from "next/server";
import { roomSchema } from "@/lib/validations/room";
import { withErrorHandler } from "@/lib/api-utils/error-handler";

const postHandler = async (request: Request) => {
  const body = await request.json();
  const { roomNumber, type, capacity, price, amenities } =
    roomSchema.parse(body);

  const newRoom = await db
    .insert(rooms)
    .values({
      roomNumber,
      type,
      capacity,
      price,
      amenities,
    })
    .returning();

  return NextResponse.json({ room: newRoom[0] });
};

const getHandler = async () => {
  const allRooms = await db.query.rooms.findMany();
  return NextResponse.json({ rooms: allRooms });
};

export const POST = withErrorHandler(postHandler);
export const GET = withErrorHandler(getHandler);
