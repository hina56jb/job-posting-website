const mongoose = require("mongoose");

const companySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    employerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    industry: { type: String, default: "IT & Software" },
    location: { type: String, default: "Pakistan" },
    website: { type: String, default: "" },
    about: { type: String, default: "" },
    logo: { type: String, default: "" },
    isApproved: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Company", companySchema);
