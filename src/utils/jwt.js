require("dotenv").config();
const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = "1d";

function generateToken(payload) {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
}

module.exports = { generateToken };

function signToken(payload) {
  if (!payload || !payload.userId) {
    throw new Error("Invalid payload for JWT");
  }

  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
}

function verifyToken(token) {
  if (!token) {
    throw new Error("Token missing");
  }

  return jwt.verify(token, JWT_SECRET);
}

module.exports = { generateToken, signToken, verifyToken };
