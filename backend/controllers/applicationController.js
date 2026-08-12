const Application = require("../models/Application");
const Job = require("../models/Job");
const Notification = require("../models/Notification");

async function apply(req, res) {
  const job = await Job.findById(req.params.jobId || req.body.jobId);
  if (!job) return res.status(404).json({ message: "Job not found" });

  const existing = await Application.findOne({ jobId: job._id, applicantId: req.user._id });
  if (existing) return res.status(400).json({ message: "You already applied to this job" });

  const application = await Application.create({
    jobId: job._id,
    applicantId: req.user._id,
    employerId: job.employerId,
    resume: req.body.resume || req.user.resume || "",
    coverLetter: req.body.coverLetter || "",
  });

  await Notification.create({
    userId: job.employerId,
    title: "New application",
    message: `${req.user.firstName} ${req.user.lastName} applied for ${job.title}`,
  });

  res.status(201).json({ application });
}

async function myApplications(req, res) {
  const applications = await Application.find({ applicantId: req.user._id })
    .populate("jobId")
    .sort({ createdAt: -1 });
  res.json({ applications });
}

async function jobApplications(req, res) {
  const job = await Job.findById(req.params.jobId);
  if (!job) return res.status(404).json({ message: "Job not found" });
  if (String(job.employerId) !== String(req.user._id) && req.user.role !== "admin") {
    return res.status(403).json({ message: "Not allowed" });
  }
  const applications = await Application.find({ jobId: job._id })
    .populate("applicantId")
    .sort({ createdAt: -1 });
  res.json({ applications });
}

async function employerApplications(req, res) {
  const filter = { employerId: req.user._id };
  if (req.query.status) filter.status = req.query.status;
  const applications = await Application.find(filter)
    .populate("jobId")
    .populate("applicantId")
    .sort({ createdAt: -1 });
  res.json({ applications });
}

async function updateStatus(req, res) {
  const application = await Application.findById(req.params.id).populate("jobId");
  if (!application) return res.status(404).json({ message: "Application not found" });
  if (String(application.employerId) !== String(req.user._id) && req.user.role !== "admin") {
    return res.status(403).json({ message: "Not allowed" });
  }
  application.status = req.body.status || application.status;
  await application.save();
  await Notification.create({
    userId: application.applicantId,
    title: "Application update",
    message: `Your application for ${application.jobId?.title || "a job"} is now ${application.status.replace("_", " ")}.`,
  });
  res.json({ application });
}

module.exports = { apply, myApplications, jobApplications, employerApplications, updateStatus };
