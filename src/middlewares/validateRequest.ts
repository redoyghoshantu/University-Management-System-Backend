import { ZodType } from "zod";
import catchAsync from "../utils/catchAsync.js";

const validateRequest = (schema: ZodType) =>
  catchAsync(async (req, res, next) => {
    //  console.log(" validateRequest চলছে:", req.body);
    const parsed = (await schema.parseAsync({ body: req.body ?? {} })) as { body: unknown };
    req.body = parsed.body; 
    next();
  });

export default validateRequest;