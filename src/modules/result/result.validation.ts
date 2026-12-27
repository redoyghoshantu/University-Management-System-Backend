import { z } from "zod";

export const createExamSchema = z.object({
  body: z.object({
    offeringId: z.string().uuid("Invalid Offering ID"),
    type: z.enum(["MIDTERM", "FINAL"]),
    totalMarks: z.number().int().min(1),
  }),
});