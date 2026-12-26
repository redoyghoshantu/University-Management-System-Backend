import { Router } from "express";
import { DepartmentControllers } from "./department.controller.js";
import { auth } from "../../middlewares/auth.middleware.js";
import validateRequest from "../../middlewares/validateRequest.js";
import { createDepartmentSchema, updateDepartmentSchema } from "./department.validation.js";


const router = Router();

router.post("/", auth("ADMIN"), validateRequest(createDepartmentSchema), DepartmentControllers.createDepartment);
router.get("/", DepartmentControllers.getAllDepartments);
router.get("/:id", DepartmentControllers.getSingleDepartment);
router.patch("/:id", auth("ADMIN"), validateRequest(updateDepartmentSchema), DepartmentControllers.updateDepartment);
router.delete("/:id", auth("ADMIN"), DepartmentControllers.deleteDepartment);

export const DepartmentRoutes = router;