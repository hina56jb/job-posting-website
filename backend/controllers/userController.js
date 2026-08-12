const User = require("../models/User");
const Job = require("../models/Job");

async function updateProfile(req, res) {
  const allowed = [
    "firstName", "lastName", "phone", "dateOfBirth", "gender", "city", "country",
    "address", "bio", "skills", "education", "experience", "certifications",
    "languages", "linkedinUrl", "githubUrl", "portfolioUrl",
  ];
  allowed.forEach((key) => {
    if (req.body[key] !== undefined) req.user[key] = req.body[key];
  });
  if (typeof req.body.skills === "string") {
    req.user.skills = req.body.skills.split(",").map((s) => s.trim()).filter(Boolean);
  }
  if (typeof req.body.languages === "string") {
    req.user.languages = req.body.languages.split(",").map((s) => s.trim()).filter(Boolean);
  }
  await req.user.save();
  res.json({ user: req.user });
}

async function uploadResume(req, res) {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });
  req.user.resume = `/uploads/${req.file.filename}`;
  await req.user.save();
  res.json({ user: req.user, resume: req.user.resume });
}

async function uploadAvatar(req, res) {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });
  req.user.profileImage = `/uploads/${req.file.filename}`;
  await req.user.save();
  res.json({ user: req.user });
}

async function savedJobs(req, res) {
  const user = await User.findById(req.user._id).populate("savedJobs");
  res.json({ jobs: user.savedJobs || [] });
}

async function addAlert(req, res) {
  req.user.jobAlerts.push({
    title: req.body.title,
    location: req.body.location || "",
    active: true,
  });
  await req.user.save();
  res.status(201).json({ jobAlerts: req.user.jobAlerts });
}

async function toggleAlert(req, res) {
  const alert = req.user.jobAlerts.id(req.params.id);
  if (!alert) return res.status(404).json({ message: "Alert not found" });
  alert.active = !alert.active;
  await req.user.save();
  res.json({ jobAlerts: req.user.jobAlerts });
}

async function dashboardStats(req, res) {
  const Application = require("../models/Application");
  const applications = await Application.find({ applicantId: req.user._id });
  res.json({
    applied: applications.length,
    saved: req.user.savedJobs.length,
    pending: applications.filter((item) => ["applied", "under_review"].includes(item.status)).length,
    interviews: applications.filter((item) => item.status === "interview").length,
  });
}

module.exports = {
  updateProfile,
  uploadResume,
  uploadAvatar,
  savedJobs,
  addAlert,
  toggleAlert,
  dashboardStats,
  Job,
};
