import {z} from "zod";


export const  initiatePaymentSchema = z.object({
    body: z.object({
        enrollmentId: z.string().uuid("Invalid Enrollment Id")
    }),
});