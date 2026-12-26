import { Router } from "express";
import { CourseControllers } from "./course.controller.js";
import { auth } from "../../middlewares/auth.middleware.js";
import validateRequest from "../../middlewares/validateRequest.js";
import { createCourseSchema, updateCourseSchema } from "./course.validation.js";

const router = Router();

router.post("/", auth("ADMIN"), validateRequest(createCourseSchema), CourseControllers.createCourse);
router.get("/", CourseControllers.getAllCourses);
router.get("/:id", CourseControllers.getSingleCourse);
router.patch("/:id", auth("ADMIN"), validateRequest(updateCourseSchema), CourseControllers.updateCourse);
router.delete("/:id", auth("ADMIN"), CourseControllers.deleteCourse);

export const CourseRoutes = router;