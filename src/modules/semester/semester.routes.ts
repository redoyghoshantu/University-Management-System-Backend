import { Router } from "express";
import { SemesterControllers } from "./semester.controller.js";
import { auth } from "../../middlewares/auth.middleware.js";
import validateRequest from "../../middlewares/validateRequest.js";
import { createSemesterSchema, updateSemesterSchema } from "./semester.validation.js";

const router = Router();

router.post("/", auth("ADMIN"), validateRequest(createSemesterSchema), SemesterControllers.createSemester);
router.get("/", SemesterControllers.getAllSemesters);
router.get("/:id", SemesterControllers.getSingleSemester);
router.patch("/:id", auth("ADMIN"), validateRequest(updateSemesterSchema), SemesterControllers.updateSemester);
router.delete("/:id", auth("ADMIN"), SemesterControllers.deleteSemester);

export const SemesterRoutes = router;