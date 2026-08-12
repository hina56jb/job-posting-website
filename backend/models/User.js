const mongoose = require("mongoose");

const educationSchema = new mongoose.Schema(
  {
    school: { type: String, trim: true },
    degree: { type: String, trim: true },
    field: { type: String, trim: true },
    startYear: Number,
    endYear: Number,
  },
  { _id: false }
);

const experienceSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true },
    company: { type: String, trim: true },
    startDate: { type: String, trim: true },
    endDate: { type: String, trim: true },
    description: { type: String, trim: true },
  },
  { _id: false }
);

const certificationSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    issuer: { type: String, trim: true },
    year: Number,
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    phone: { type: String, trim: true },
    profileImage: { type: String, default: "" },
    role: {
      type: String,
      enum: ["job_seeker", "employer", "admin"],
      default: "job_seeker",
    },
    dateOfBirth: Date,
    gender: {
      type: String,
      enum: ["female", "male", "other", "prefer_not_to_say", ""],
      default: "",
    },
    city: { type: String, trim: true },
    country: { type: String, trim: true },
    address: { type: String, trim: true },
    bio: { type: String, trim: true },
    skills: [{ type: String, trim: true }],
    education: [educationSchema],
    experience: [experienceSchema],
    certifications: [certificationSchema],
    languages: [{ type: String, trim: true }],
    resume: { type: String, default: "" },
    linkedinUrl: { type: String, trim: true },
    githubUrl: { type: String, trim: true },
    portfolioUrl: { type: String, trim: true },
    savedJobs: [{ type: mongoose.Schema.Types.ObjectId, ref: "Job" }],
    jobAlerts: [
      {
        title: { type: String, trim: true },
        location: { type: String, trim: true },
        active: { type: Boolean, default: true },
      },
    ],
    isVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    isApproved: { type: Boolean, default: true },
  },
  { timestamps: true }
);

userSchema.virtual("location").get(function () {
  return { city: this.city, country: this.country };
});

userSchema.virtual("socialLinks").get(function () {
  return {
    linkedin: this.linkedinUrl,
    github: this.githubUrl,
    portfolio: this.portfolioUrl,
  };
});

userSchema.set("toJSON", {
  virtuals: true,
  versionKey: false,
  transform(_doc, ret) {
    delete ret.password;
    return ret;
  },
});

module.exports = mongoose.model("User", userSchema);
