import { Router } from "express";
import { ResultControllers } from "./result.controller.js";
import { auth } from "../../middlewares/auth.middleware.js";
import validateRequest from "../../middlewares/validateRequest.js";
import { createExamSchema, createResultSchema } from "./result.validation.js";

export const ExamRoutes = Router();
ExamRoutes.post("/", auth("FACULTY"), validateRequest(createExamSchema), ResultControllers.createExam);
ExamRoutes.get("/offering/:offeringId", auth("FACULTY", "ADMIN"), ResultControllers.getExamsByOffering);

export const ResultRoutes = Router();
ResultRoutes.post("/", auth("FACULTY"), validateRequest(createResultSchema), ResultControllers.upsertResult);
ResultRoutes.get("/my-results", auth("STUDENT"), ResultControllers.getMyResults);
