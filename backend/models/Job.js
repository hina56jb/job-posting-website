const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    companyName: { type: String, required: true, trim: true },
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: "Company" },
    employerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    description: { type: String, required: true },
    requirements: [{ type: String }],
    responsibilities: [{ type: String }],
    location: { type: String, required: true },
    salaryMin: { type: Number, default: 0 },
    salaryMax: { type: Number, default: 0 },
    jobType: { type: String, default: "Full Time" },
    workMode: { type: String, default: "Onsite" },
    category: { type: String, default: "IT & Software" },
    experience: { type: String, default: "1-2 Years" },
    skills: [{ type: String }],
    deadline: Date,
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "approved",
    },
    reported: { type: Boolean, default: false },
    reportReason: { type: String, default: "" },
  },
  { timestamps: true }
);

jobSchema.virtual("salaryLabel").get(function () {
  if (!this.salaryMin && !this.salaryMax) return "Salary not listed";
  const min = Number(this.salaryMin || 0).toLocaleString();
  const max = Number(this.salaryMax || 0).toLocaleString();
  return `PKR ${min} - ${max}`;
});

jobSchema.set("toJSON", { virtuals: true, versionKey: false });

module.exports = mongoose.model("Job", jobSchema);
