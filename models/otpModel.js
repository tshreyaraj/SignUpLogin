import mongoose from "mongoose";

const otpSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true
    },
    phone: {
      type: String
    },
    emailOtp: String,
    phoneOtp: String,
    otpExpiry: Date
  },
  { timestamps: true }
);

const OTP = mongoose.model("OTP", otpSchema);

export default OTP;