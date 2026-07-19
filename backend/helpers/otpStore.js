const otps = require("../models/otp")
// In-memory OTP store (use Redis/DB for production)
const otpStore = new Map();

async function storeOTP(email, otp) {
    console.log("Your otp is here: " + otp)
    const otprecord = await otps.create({otp:otp,email:email})
    otpStore.set(email, {
        otp,
        expiresAt: Date.now() + 5 * 60 * 1000, // 5 minutes expiry
    });
    console.log(otprecord)
}

async   function verifyOTP(email, enteredOtp) {
  const record = otpStore.get(email);
  console.log("recived otp: "  + enteredOtp)
  console.log(record);
  if (!record) return false;

  const isValid = record.otp === enteredOtp && Date.now() < record.expiresAt;
  if (isValid) otpStore.delete(email); // delete after success
  if(isValid) await otps.deleteOne({email});
  return isValid;
}

module.exports = { storeOTP, verifyOTP };
