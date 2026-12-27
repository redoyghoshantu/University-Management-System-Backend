import  {z } from "zod";

export const updateRoleSchema = z.object({
  body: z.object({
     role: z.enum(["STUDENT","FACULTY","ADMIN"])
  }),
});