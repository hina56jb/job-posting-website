const User = require("../models/User");
const Job = require("../models/Job");
const Application = require("../models/Application");
const Company = require("../models/Company");

async function stats(_req, res) {
  const [users, employers, jobs, applications] = await Promise.all([
    User.countDocuments({ role: "job_seeker" }),
    User.countDocuments({ role: "employer" }),
    Job.countDocuments(),
    Application.countDocuments(),
  ]);
  res.json({ users, employers, jobs, applications });
}

async function listUsers(req, res) {
  const role = req.query.role;
  const filter = role ? { role } : {};
  const users = await User.find(filter).sort({ createdAt: -1 });
  res.json({ users });
}

async function toggleUser(req, res) {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  user.isActive = !user.isActive;
  await user.save();
  res.json({ user });
}

async function listJobs(req, res) {
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.reported === "true") filter.reported = true;
  const jobs = await Job.find(filter).sort({ createdAt: -1 });
  res.json({ jobs });
}

async function moderateJob(req, res) {
  const job = await Job.findById(req.params.id);
  if (!job) return res.status(404).json({ message: "Job not found" });
  if (req.body.status) job.status = req.body.status;
  if (req.body.reported === false) job.reported = false;
  await job.save();
  res.json({ job });
}

async function deleteJob(req, res) {
  await Job.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
}

async function listApplications(_req, res) {
  const applications = await Application.find()
    .populate("jobId")
    .populate("applicantId")
    .sort({ createdAt: -1 })
    .limit(100);
  res.json({ applications });
}

async function approveEmployer(req, res) {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  user.isApproved = true;
  await user.save();
  const company = await Company.findOne({ employerId: user._id });
  if (company) {
    company.isApproved = true;
    await company.save();
  }
  res.json({ user });
}

module.exports = {
  stats,
  listUsers,
  toggleUser,
  listJobs,
  moderateJob,
  deleteJob,
  listApplications,
  approveEmployer,
};
