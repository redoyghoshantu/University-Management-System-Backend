import { Router } from "express";
import { PaymentControllers } from "./payment.controller.js";
import { auth } from "../../middlewares/auth.middleware.js";
import validateRequest from "../../middlewares/validateRequest.js";
import { initiatePaymentSchema } from "./payment.validation.js";

const router = Router();

router.post("/initiate", auth("STUDENT"), validateRequest(initiatePaymentSchema), PaymentControllers.initiatePayment);
router.get("/my-payments", auth("STUDENT"), PaymentControllers.getMyPayments);
router.get("/success", PaymentControllers.paymentSuccess); 
router.get("/cancel", PaymentControllers.paymentCancel);
router.get("/:id", auth(), PaymentControllers.getPaymentById);

export const PaymentRoutes = router;
