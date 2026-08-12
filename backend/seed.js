const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Company = require("./models/Company");
const Job = require("./models/Job");
const Application = require("./models/Application");
const Notification = require("./models/Notification");
const Message = require("./models/Message");
const sampleJobs = require("./data/jobs");

async function seedIfEmpty() {
  const count = await User.countDocuments();
  const jobCount = await Job.countDocuments();
  if (count > 0 && jobCount > 0) {
    console.log("[seed] Database already has data — skip seed.");
    return;
  }
  if (count > 0 && jobCount === 0) {
    const employer = await User.findOne({ role: "employer" });
    if (employer) {
      const company = await Company.findOne({ employerId: employer._id }) || await Company.create({
        name: "HireAI Partners",
        employerId: employer._id,
        location: "Lahore, Pakistan",
      });
      await Job.insertMany(sampleJobs.map((job) => ({ ...job, employerId: employer._id, companyId: company._id, status: "approved" })));
      console.log("[seed] Jobs added to existing employer.");
    }
    return;
  }

  const password = await bcrypt.hash("password123", 10);

  const seeker = await User.create({
    firstName: "Hina",
    lastName: "Naveed",
    email: "hina@example.com",
    password,
    phone: "03001234567",
    role: "job_seeker",
    city: "Faisalabad",
    country: "Pakistan",
    bio: "Computer Science student and aspiring software developer.",
    skills: ["HTML", "CSS", "JavaScript", "React", "Python"],
    languages: ["English", "Urdu"],
    education: [{ school: "Government College University", degree: "BS Computer Science", field: "Computer Science", startYear: 2022, endYear: 2026 }],
    experience: [{ title: "Frontend Intern", company: "Local Tech Studio", startDate: "2025-06", endDate: "2025-09", description: "Built responsive pages with HTML, CSS, and JavaScript." }],
    linkedinUrl: "https://linkedin.com/in/hinanaveed",
    githubUrl: "https://github.com/hinanaveed",
    portfolioUrl: "https://hinanaveed.dev",
    isVerified: true,
    isActive: true,
    jobAlerts: [{ title: "React Developer", location: "Lahore", active: true }],
  });

  const employer = await User.create({
    firstName: "Ali",
    lastName: "Khan",
    email: "employer@example.com",
    password,
    phone: "03007654321",
    role: "employer",
    city: "Lahore",
    country: "Pakistan",
    bio: "Talent partner hiring across Pakistan.",
    isVerified: true,
    isApproved: true,
  });

  const admin = await User.create({
    firstName: "HireAI",
    lastName: "Admin",
    email: "admin@example.com",
    password,
    role: "admin",
    city: "Lahore",
    country: "Pakistan",
    isVerified: true,
    isApproved: true,
  });

  const company = await Company.create({
    name: "HireAI Partners",
    employerId: employer._id,
    industry: "IT & Software",
    location: "Lahore, Pakistan",
    website: "https://hireai.local",
    about: "We post roles from growing teams across Pakistan.",
    isApproved: true,
  });

  const jobs = await Job.insertMany(
    sampleJobs.map((job) => ({
      ...job,
      employerId: employer._id,
      companyId: company._id,
      status: "approved",
    }))
  );

  await Application.create({
    jobId: jobs[0]._id,
    applicantId: seeker._id,
    employerId: employer._id,
    coverLetter: "I would love to join the Software Engineer team.",
    status: "under_review",
  });

  await Application.create({
    jobId: jobs[1]._id,
    applicantId: seeker._id,
    employerId: employer._id,
    coverLetter: "Frontend is my focus.",
    status: "applied",
  });

  seeker.savedJobs = [jobs[0]._id, jobs[1]._id, jobs[7]._id];
  await seeker.save();

  await Notification.create([
    { userId: seeker._id, title: "Welcome to HireAI", message: "Your job seeker account is ready." },
    { userId: employer._id, title: "New application", message: "Hina Naveed applied for Software Engineer." },
    { userId: admin._id, title: "Platform ready", message: "Seed data loaded." },
  ]);

  await Message.create({
    from: employer._id,
    to: seeker._id,
    body: "Are you available for an interview?",
  });

  console.log("[seed] Demo accounts created:");
  console.log("  Seeker   hina@example.com / password123");
  console.log("  Employer employer@example.com / password123");
  console.log("  Admin    admin@example.com / password123");
}

module.exports = { seedIfEmpty };
