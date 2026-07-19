const User = require("../models/users");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt"); // ✅ bcrypt added
const {
  sendVerificationCodeViaEmail,
  verifyCodeViaEmail,
} = require("../helpers/emailVerification");

const initiateRegister = async (req, res) => {
  const { value } = req.body;

  const existingUser = await User.findOne({ email: value });
  if (existingUser)
    return res.status(400).json({ message: "User already exists!" });
console.log(value)
  const verification = await sendVerificationCodeViaEmail(value);
  if (!verification)
    return res.status(400).json({ message: "Error sending OTP" });

  res.json({
    message: "Verification code sent!",
    verificationId: verification._id, 
  });
};

const create = async (req, res) => {
  try {
    const { email, password, token,first_name,last_name,enrollment,role} = req.body;

    if (!/^[0-9]{6}$/.test(token))
      return res.status(400).json({ message: "Invalid OTP" });

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const isVerified = await verifyCodeViaEmail(email, token);
    if (!isVerified) return res.status(400).json({ message: "Incorrect OTP" });

    // ✅ Hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      email,
      password: hashedPassword,
      first_name,last_name,enrollment,role
    });

    const accessToken = jwt.sign(
      { _id: user._id, email },
      process.env.JWTSECRET
    );

    res.json({ message: "User Created", user, accessToken });
  } catch (err) {
    console.error("Signup error:", err.message);
    res.status(500).json({ message: err.message });
  }
};

module.exports = { initiateRegister, create };
