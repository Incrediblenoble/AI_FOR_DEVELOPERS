import { z } from "zod";

export const roomSchema = z.object({
  roomNumber: z.string().min(1),
  type: z.string().min(3),
  capacity: z.number().int().positive(),
  price: z.string(),
  amenities: z.array(z.string()),
});
