require("dotenv").config();
const Maid = require("../model/maidmodel");
const User = require("../model/user.model");
const { generateToken, signToken, verifyToken } = require("../utils/jwt");

function sendTokenResponse(res, token, message) {
  res.status(200).json({
    success: true,
    message: message || "Operation successful",
    token,
  });
}

exports.register = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ error: "Email and password are required." });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res
        .status(409)
        .json({ error: "A user with this email already exists." });
    }

    if (role === "maid") {
      const maid = await User.create({ email, password, role: "maid" });

      return res.status(201).json("Maid registered successfully");
    }

    const user = await User.create({ email, password, role: role || "Admin" });
    return res.status(201).json("Admin registered successfully");
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ error: "Registration failed due to a server error." });
  }
};

exports.adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ error: "Email and password are required." });
    }

    const adminUser = await User.findOne({ email });

    if (!adminUser || adminUser.role !== "admin") {
      return res.status(401).json({ error: "Invalid admin credentials" });
    }

    const token = generateToken({
      email: adminUser.email,
      role: adminUser.role,
    });
    sendTokenResponse(res, token, "Admin login successful");
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Login Failed" });
  }
};

exports.maidLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const maid = await User.findOne({ email });

    if (!maid) {
      return res.status(401).json({ error: "Invalid maid credentials" });
    }

    const token = generateToken({ email: maid.email, role: maid.role });
    sendTokenResponse(res, token, "Maid login successful");
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Login Failed" });
  }
};

exports.protect = (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res
      .status(401)
      .json({ error: "Not authorized to access this route" });
  }

  try {
    const decoded = verifyToken(token);

    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid token or token expired" });
  }
};

exports.adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    return res.status(403).json({ error: "Forbidden: Admins only access" });
  }
};
