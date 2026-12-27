import { Router } from "express";
import { AuthControllers } from "./auth.controller.js";
import { auth } from "../../middlewares/auth.middleware.js";
import validateRequest from "../../middlewares/validateRequest.js";
import { loginSchema, refreshTokenSchema, registerSchema, updateMeSchema } from "./auth.validation.js";

const router = Router();

router.post("/register", validateRequest(registerSchema), AuthControllers.register);
router.post("/login", validateRequest(loginSchema), AuthControllers.login);
router.post("/refresh-token", validateRequest(refreshTokenSchema), AuthControllers.refreshToken);
router.get("/me", auth(), AuthControllers.getMe);
router.patch("/me", auth(), validateRequest(updateMeSchema), AuthControllers.updateMe);
router.get("/google", AuthControllers.googleRedirect);
router.get("/google/callback", AuthControllers.googleCallback);


export const AuthRoutes = router;