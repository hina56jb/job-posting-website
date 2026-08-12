const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { signToken } = require("../utils/token");

async function register(req, res) {
  const { firstName, lastName, email, password, role, phone } = req.body;
  if (!firstName || !lastName || !email || !password) {
    return res.status(400).json({ message: "All required fields must be filled" });
  }

  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) return res.status(400).json({ message: "Email already registered" });

  const allowedRoles = ["job_seeker", "employer"];
  const nextRole = allowedRoles.includes(role) ? role : "job_seeker";
  const hashed = await bcrypt.hash(password, 10);

  const user = await User.create({
    firstName,
    lastName,
    email: email.toLowerCase(),
    password: hashed,
    role: nextRole,
    phone,
    isVerified: true,
    isApproved: nextRole === "job_seeker",
  });

  const token = signToken(user);
  res.status(201).json({ token, user: user.toJSON() });
}

async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email: (email || "").toLowerCase() }).select("+password");
  if (!user) return res.status(400).json({ message: "Invalid email or password" });
  if (!user.isActive) return res.status(403).json({ message: "Account is blocked" });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ message: "Invalid email or password" });

  const token = signToken(user);
  const safe = user.toJSON();
  delete safe.password;
  res.json({ token, user: safe });
}

async function me(req, res) {
  const user = await User.findById(req.user._id).populate("savedJobs");
  res.json({ user });
}

module.exports = { register, login, me };
