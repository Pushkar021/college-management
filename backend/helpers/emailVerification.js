const { sendEmailOTP } = require("./email");
const { storeOTP, verifyOTP } = require("./otpStore");

async function sendVerificationCodeViaEmail(email) {
  const otp = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit OTP
  const success = await sendEmailOTP(email, otp);
  if (success) {
    storeOTP(email, otp);
    return { _id: email }; // dummy ID for client tracking
  } else {
    return null;
  }
}

async function verifyCodeViaEmail(email, token) {
  return verifyOTP(email, token);
}

module.exports = { sendVerificationCodeViaEmail, verifyCodeViaEmail };
