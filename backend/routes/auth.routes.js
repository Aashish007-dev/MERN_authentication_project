import express from "express";
import { registerController, loginController, logoutController, sentVerifyOtpController, verifyEmailController, isAuthenticatedController, sendResetOtpController, resetPasswordController } from "../controllers/auth.controller.js";
import userAuthMiddleware  from "../middleware/userAuth.middleware.js";


const router = express.Router();

router.post("/register", registerController);
router.post("/login", loginController);
router.post("/logout", logoutController);

router.post("/send-verify-otp",userAuthMiddleware ,sentVerifyOtpController);
router.post("/verify-account", userAuthMiddleware ,verifyEmailController);
router.post("/is-auth", userAuthMiddleware ,isAuthenticatedController);

router.post("/send-reset-otp", sendResetOtpController);
router.post("/reset-password", resetPasswordController);

export default router;
