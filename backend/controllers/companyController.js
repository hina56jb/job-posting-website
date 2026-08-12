const Company = require("../models/Company");
const Job = require("../models/Job");

async function listCompanies(_req, res) {
  const companies = await Company.find({ isApproved: true }).sort({ name: 1 });
  res.json({ companies });
}

async function getCompany(req, res) {
  const company = await Company.findById(req.params.id);
  if (!company) return res.status(404).json({ message: "Company not found" });
  const jobs = await Job.find({ companyId: company._id, status: "approved" });
  res.json({ company, jobs });
}

async function myCompany(req, res) {
  let company = await Company.findOne({ employerId: req.user._id });
  if (!company) {
    company = await Company.create({
      name: `${req.user.firstName} ${req.user.lastName} Company`,
      employerId: req.user._id,
      location: [req.user.city, req.user.country].filter(Boolean).join(", ") || "Pakistan",
    });
  }
  res.json({ company });
}

async function updateCompany(req, res) {
  let company = await Company.findOne({ employerId: req.user._id });
  if (!company) {
    company = await Company.create({ name: req.body.name || "My Company", employerId: req.user._id });
  }
  Object.assign(company, req.body);
  await company.save();
  res.json({ company });
}

module.exports = { listCompanies, getCompany, myCompany, updateCompany };
