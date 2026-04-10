import express from "express";
import * as controller from "../controllers/auth.controller.js";

const router = express.Router();

console.log("📌 Auth routes initialized");

// Middleware to log every request hitting this router
router.use((req, res, next) => {
  console.log(`➡️ Route Hit: ${req.method} ${req.originalUrl}`);
  next();
});

router.post("/register", controller.register);
router.post("/login", controller.login);

router.post("/send-email-otp", controller.sendEmailOtp);
router.post("/verify-email-otp", controller.verifyEmailOtp);

router.post("/send-phone-otp", controller.sendPhoneOtp);
router.post("/verify-phone-otp", controller.verifyPhoneOtp);

export default router;