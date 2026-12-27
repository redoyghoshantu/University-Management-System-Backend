import { z } from "zod";

export const createExamSchema = z.object({
  body: z.object({
    offeringId: z.string().uuid("Invalid Offering ID"),
    type: z.enum(["MIDTERM", "FINAL"]),
    totalMarks: z.number().int().min(1),
  }),
});

export const createResultSchema = z.object({
    body: z.object({
        examId: z.string().uuid("Invalid Exam Id"),
        enrollmentId: z.string().uuid("Invalid enrollment Id"),
        marksObtained: z.number().min(0)
    }),
});