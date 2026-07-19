const User = require("../models/users");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt"); // ✅ bcrypt added

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("Attempt login:", email, password);

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid credentials" });

    const accessToken = jwt.sign(
      { _id: user._id, email: user.email },
      process.env.JWTSECRET
    );

    res.json({
      message: "Login successful",
      accessToken,
      user: {
        _id: user._id,
        email: user.email,
      },
    });
  } catch (err) {
    console.error("Login error:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = login;
