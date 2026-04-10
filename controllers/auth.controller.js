import * as authService from "../services/auth.service.js";
import { generateToken } from "../utils/jwt.js";
import { sendEmail } from "../utils/sendEmail.js";

// REGISTER
export const register = async (req, res) => {
  console.log("➡️ REGISTER API HIT", req.body);

  try {
    console.log("Step 1: Calling registerUser service...");
    const user = await authService.registerUser(req.body);

    console.log("Step 2: User created successfully:", user);

    res.json({ message: "User registered", user });
  } catch (err) {
    console.error("❌ REGISTER ERROR:", err);
    res.status(400).json({ error: err.message });
  }
};

// LOGIN
export const login = async (req, res) => {
  console.log("➡️ LOGIN API HIT", req.body);

  try {
    console.log("Step 1: Calling login service...");
    const user = await authService.loginWithPassword(
      req.body.email,
      req.body.password
    );

    console.log("Step 2: User found:", user);

    const token = generateToken(user);
    console.log("Step 3: Token generated");

    res.json({ token, user });
  } catch (err) {
    console.error("❌ LOGIN ERROR:", err);
    res.status(400).json({ error: err.message });
  }
};

// SEND EMAIL OTP
export const sendEmailOtp = async (req, res) => {
  console.log("➡️ SEND EMAIL OTP HIT", req.body);

  try {
    const { user, otp } = await authService.sendEmailOtp(req.body.email);

    console.log("Generated OTP:", otp);

    await sendEmail(req.body.email, otp);
    console.log("Email sent successfully");

    res.json({ message: "OTP sent to email" });
  } catch (err) {
    console.error("❌ EMAIL OTP ERROR:", err);
    res.status(400).json({ error: err.message });
  }
};

// VERIFY EMAIL OTP
export const verifyEmailOtp = async (req, res) => {
  console.log("➡️ VERIFY EMAIL OTP HIT", req.body);

  try {
    const user = await authService.verifyEmailOtp(
      req.body.email,
      req.body.otp
    );

    console.log("OTP verified");

    const token = generateToken(user);

    res.json({ token });
  } catch (err) {
    console.error("❌ VERIFY EMAIL OTP ERROR:", err);
    res.status(400).json({ error: err.message });
  }
};

// SEND PHONE OTP
export const sendPhoneOtp = async (req, res) => {
  console.log("➡️ SEND PHONE OTP HIT", req.body);

  try {
    const { otp } = await authService.sendPhoneOtp(req.body.phone);

    console.log("📱 Phone OTP:", otp);

    res.json({ message: "OTP sent to phone" });
  } catch (err) {
    console.error("❌ PHONE OTP ERROR:", err);
    res.status(400).json({ error: err.message });
  }
};

// VERIFY PHONE OTP
export const verifyPhoneOtp = async (req, res) => {
  console.log("➡️ VERIFY PHONE OTP HIT", req.body);

  try {
    const user = await authService.verifyPhoneOtp(
      req.body.phone,
      req.body.otp
    );

    console.log("OTP verified successfully");

    const token = generateToken(user);

    res.json({ token });
  } catch (err) {
    console.error("❌ VERIFY PHONE OTP ERROR:", err);
    res.status(400).json({ error: err.message });
  }
};