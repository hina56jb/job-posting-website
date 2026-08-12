const Job = require("../models/Job");
const User = require("../models/User");
const Company = require("../models/Company");

function postedDaysAgo(date) {
  return Math.max(0, Math.floor((Date.now() - new Date(date).getTime()) / 86400000));
}

function withMeta(job) {
  const json = job.toJSON ? job.toJSON() : job;
  return { ...json, postedDaysAgo: postedDaysAgo(json.createdAt) };
}

async function listJobs(req, res) {
  const { q, location, company, type, experience, salaryMin, salaryMax, category, featured } = req.query;
  const filter = { status: "approved" };

  if (q) filter.$or = [
    { title: new RegExp(q, "i") },
    { companyName: new RegExp(q, "i") },
    { skills: new RegExp(q, "i") },
  ];
  if (location) filter.location = new RegExp(location, "i");
  if (company) filter.companyName = new RegExp(company, "i");
  if (category) filter.category = new RegExp(category, "i");
  if (experience) filter.experience = experience;
  if (type) {
    filter.$or = [{ jobType: type }, { workMode: type }];
  }
  if (salaryMin) filter.salaryMax = { $gte: Number(salaryMin) };
  if (salaryMax) filter.salaryMin = { ...(filter.salaryMin || {}), $lte: Number(salaryMax) };

  let query = Job.find(filter).sort({ createdAt: -1 });
  if (featured === "true") query = query.limit(4);
  const jobs = await query;
  res.json({ jobs: jobs.map(withMeta) });
}

async function getJob(req, res) {
  const job = await Job.findById(req.params.id);
  if (!job) return res.status(404).json({ message: "Job not found" });
  res.json({ job: withMeta(job) });
}

async function createJob(req, res) {
  const company = await Company.findOne({ employerId: req.user._id });
  const job = await Job.create({
    ...req.body,
    requirements: toList(req.body.requirements),
    responsibilities: toList(req.body.responsibilities),
    skills: toList(req.body.skills),
    companyName: req.body.companyName || company?.name || `${req.user.firstName} Hiring`,
    companyId: company?._id,
    employerId: req.user._id,
    status: "approved",
  });
  res.status(201).json({ job: withMeta(job) });
}

async function updateJob(req, res) {
  const job = await Job.findById(req.params.id);
  if (!job) return res.status(404).json({ message: "Job not found" });
  if (String(job.employerId) !== String(req.user._id) && req.user.role !== "admin") {
    return res.status(403).json({ message: "Not your job" });
  }
  Object.assign(job, {
    ...req.body,
    requirements: req.body.requirements ? toList(req.body.requirements) : job.requirements,
    responsibilities: req.body.responsibilities ? toList(req.body.responsibilities) : job.responsibilities,
    skills: req.body.skills ? toList(req.body.skills) : job.skills,
  });
  await job.save();
  res.json({ job: withMeta(job) });
}

async function deleteJob(req, res) {
  const job = await Job.findById(req.params.id);
  if (!job) return res.status(404).json({ message: "Job not found" });
  if (String(job.employerId) !== String(req.user._id) && req.user.role !== "admin") {
    return res.status(403).json({ message: "Not your job" });
  }
  await job.deleteOne();
  res.json({ ok: true });
}

async function myJobs(req, res) {
  const jobs = await Job.find({ employerId: req.user._id }).sort({ createdAt: -1 });
  res.json({ jobs: jobs.map(withMeta) });
}

async function toggleSave(req, res) {
  const jobId = req.params.id;
  const user = await User.findById(req.user._id);
  const exists = user.savedJobs.some((id) => String(id) === String(jobId));
  if (exists) user.savedJobs = user.savedJobs.filter((id) => String(id) !== String(jobId));
  else user.savedJobs.push(jobId);
  await user.save();
  res.json({ saved: !exists, savedJobs: user.savedJobs });
}

async function reportJob(req, res) {
  const job = await Job.findById(req.params.id);
  if (!job) return res.status(404).json({ message: "Job not found" });
  job.reported = true;
  job.reportReason = req.body.reason || "Reported by user";
  await job.save();
  res.json({ ok: true });
}

function toList(value) {
  if (Array.isArray(value)) return value.filter(Boolean);
  if (typeof value === "string") {
    return value.split(/[\n,]/).map((item) => item.trim()).filter(Boolean);
  }
  return [];
}

module.exports = { listJobs, getJob, createJob, updateJob, deleteJob, myJobs, toggleSave, reportJob };
