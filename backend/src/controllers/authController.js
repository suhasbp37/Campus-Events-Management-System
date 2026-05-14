import User from "../models/User.js";
import asyncHandler from "../utils/asyncHandler.js";
import { signToken, sendTokenCookie, clearTokenCookie } from "../utils/jwt.js";

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    res.status(400);
    throw new Error("Email already in use");
  }

  const user = await User.create({ name, email, password });
  const token = signToken({ id: user._id });
  sendTokenCookie(res, token);

  res.status(201).json({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    res.status(401);
    throw new Error("Invalid credentials");
  }

  const token = signToken({ id: user._id });
  sendTokenCookie(res, token);

  res.json({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
});

export const logout = asyncHandler(async (req, res) => {
  clearTokenCookie(res);
  res.json({ message: "Logged out" });
});

export const getMe = asyncHandler(async (req, res) => {
  res.json({ user: req.user });
});
