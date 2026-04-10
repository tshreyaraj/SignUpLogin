import User from "../models/user.model.js";
import OTP from "../models/otpModel.js";
import bcrypt from "bcryptjs";
import { generateOTP } from "../utils/otp.js";

// REGISTER USER
export const registerUser = async (data) => {
  const { name, email, password, phone } = data;

  const hashed = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    phone,
    password: hashed
  });

  return user;
};

// LOGIN WITH PASSWORD
export const loginWithPassword = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error("User not found");

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new Error("Invalid password");

  return user;
};

// SEND EMAIL
export const sendEmailOtp = async (email) => {
  const otp = generateOTP();

  // delete old OTP if exists
  await OTP.deleteMany({ email });

  const otpDoc = await OTP.create({
    email,
    emailOtp: otp,
    otpExpiry: Date.now() + 5 * 60 * 1000
  });

  return { otp: otpDoc.emailOtp };
};



export const verifyEmailOtp = async (email, otp) => {
  console.log("🔥 VERIFY SERVICE RUNNING");

  const otpRecord = await OTP.findOne({ email });

  if (!otpRecord) {
    throw new Error("OTP not found");
  }

  if (otpRecord.emailOtp.trim() !== otp.trim()) {
    throw new Error("Invalid OTP");
  }

  if (otpRecord.otpExpiry < Date.now()) {
    throw new Error("OTP expired");
  }

  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("User not found");
  }

  console.log("Updating email:", email);

  await User.updateOne(
    { _id: user._id },
    { $set: { isVerified: true } }
  );

  const updatedUser = await User.findById(user._id);
  console.log("After update:", updatedUser.isVerified);

  await OTP.deleteOne({ email });

  return updatedUser;
};


// SEND PHONE OTP
export const sendPhoneOtp = async (phone) => {
  const otp = generateOTP();

  const user = await User.findOneAndUpdate(
    { phone },
    {
      phoneOtp: otp,
      otpExpiry: Date.now() + 10 * 60 * 1000
    },
    { new: true }
  );

  return { user, otp };
};

// VERIFY PHONE OTP
export const verifyPhoneOtp = async (phone, otp) => {
  const user = await User.findOne({ phone });

  if (!user || user.phoneOtp !== otp)
    throw new Error("Invalid OTP");

  if (user.otpExpiry < Date.now())
    throw new Error("OTP expired");

  user.phoneOtp = null;
  await user.save();

  return user;
};