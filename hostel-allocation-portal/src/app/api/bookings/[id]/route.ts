import { db } from "@/db";
import { bookings } from "@/db/schema";
import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { updateBookingStatusSchema } from "@/lib/validations/booking";
import { idSchema } from "@/lib/validations/params";
import { withErrorHandler } from "@/lib/api-utils/error-handler";

const getHandler = async (
  request: Request,
  { params }: { params: { id: string } }
) => {
  const { id } = idSchema.parse(params);
  const booking = await db.query.bookings.findFirst({
    where: eq(bookings.id, parseInt(id)),
  });
  return NextResponse.json({ booking });
};

const putHandler = async (
  request: Request,
  { params }: { params: { id: string } }
) => {
  const { id } = idSchema.parse(params);
  const body = await request.json();
  const { status } = updateBookingStatusSchema.parse(body);

  const updatedBooking = await db
    .update(bookings)
    .set({
      status,
    })
    .where(eq(bookings.id, parseInt(id)))
    .returning();

  return NextResponse.json({ booking: updatedBooking[0] });
};

const deleteHandler = async (
  request: Request,
  { params }: { params: { id: string } }
) => {
  const { id } = idSchema.parse(params);

  await db.delete(bookings).where(eq(bookings.id, parseInt(id)));

  return NextResponse.json({ message: "Booking deleted successfully" });
};

export const GET = withErrorHandler(getHandler);
export const PUT = withErrorHandler(putHandler);
export const DELETE = withErrorHandler(deleteHandler);
