import { db } from "@/db";
import { bookings } from "@/db/schema";
import { NextResponse } from "next/server";
import { bookingSchema } from "@/lib/validations/booking";
import { withErrorHandler } from "@/lib/api-utils/error-handler";

const postHandler = async (request: Request) => {
  const body = await request.json();
  const { userId, roomId, checkInDate, checkOutDate, totalPrice } =
    bookingSchema.parse(body);

  const newBooking = await db
    .insert(bookings)
    .values({
      userId,
      roomId,
      checkInDate,
      checkOutDate,
      totalPrice,
    })
    .returning();

  return NextResponse.json({ booking: newBooking[0] });
};

const getHandler = async () => {
  const allBookings = await db.query.bookings.findMany();
  return NextResponse.json({ bookings: allBookings });
};

export const POST = withErrorHandler(postHandler);
export const GET = withErrorHandler(getHandler);
