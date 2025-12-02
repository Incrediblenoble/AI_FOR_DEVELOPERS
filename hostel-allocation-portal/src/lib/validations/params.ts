import { z } from "zod";

export const idSchema = z.object({
  id: z.string().refine((val) => !isNaN(parseInt(val)), {
    message: "ID must be a number",
  }),
});
