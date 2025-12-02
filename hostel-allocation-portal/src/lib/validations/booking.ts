import { z } from "zod";

export const bookingSchema = z.object({
  userId: z.number().int().positive(),
  roomId: z.number().int().positive(),
  checkInDate: z.string().pipe(z.coerce.date()),
  checkOutDate: z.string().pipe(z.coerce.date()),
  totalPrice: z.string(),
});

export const updateBookingStatusSchema = z.object({
  status: z.enum(["confirmed", "cancelled"]),
});
