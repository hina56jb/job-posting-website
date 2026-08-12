const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sampleJobs = require("./data/jobs");

function id() {
  return `id_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

function tokenFor(user) {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || "hireai-dev-secret", { expiresIn: "7d" });
}

function publicUser(user) {
  const { password, ...safe } = user;
  return safe;
}

function registerDemoApi(app) {
  const password = bcrypt.hashSync("password123", 8);
  const seeker = {
    _id: "usr_seeker",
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
    education: [{ school: "GCU", degree: "BS Computer Science", field: "CS", startYear: 2022, endYear: 2026 }],
    experience: [],
    certifications: [],
    savedJobs: [],
    jobAlerts: [{ _id: "al1", title: "React Developer", location: "Lahore", active: true }],
    resume: "",
    profileImage: "",
    isActive: true,
    isVerified: true,
  };
  const employer = {
    _id: "usr_employer",
    firstName: "Ali",
    lastName: "Khan",
    email: "employer@example.com",
    password,
    role: "employer",
    city: "Lahore",
    country: "Pakistan",
    isActive: true,
    isApproved: true,
    savedJobs: [],
    jobAlerts: [],
    skills: [],
  };
  const admin = {
    _id: "usr_admin",
    firstName: "HireAI",
    lastName: "Admin",
    email: "admin@example.com",
    password,
    role: "admin",
    isActive: true,
    savedJobs: [],
    jobAlerts: [],
    skills: [],
  };

  const users = [seeker, employer, admin];
  const companies = [{
    _id: "co1",
    name: "HireAI Partners",
    employerId: employer._id,
    industry: "IT & Software",
    location: "Lahore, Pakistan",
    website: "https://hireai.local",
    about: "Hiring teams across Pakistan.",
    isApproved: true,
  }];
  const jobs = sampleJobs.map((job, index) => ({
    ...job,
    _id: `job_${index + 1}`,
    employerId: employer._id,
    companyId: "co1",
    status: "approved",
    reported: false,
    createdAt: new Date(Date.now() - (index + 1) * 86400000).toISOString(),
    salaryLabel: `PKR ${job.salaryMin.toLocaleString()} - ${job.salaryMax.toLocaleString()}`,
    postedDaysAgo: index + 1,
  }));
  seeker.savedJobs = [jobs[0]._id, jobs[1]._id];
  const applications = [
    { _id: "app1", jobId: jobs[0], applicantId: seeker, employerId: employer._id, coverLetter: "Excited to apply.", status: "under_review", createdAt: new Date().toISOString() },
    { _id: "app2", jobId: jobs[1], applicantId: seeker, employerId: employer._id, coverLetter: "Frontend is my focus.", status: "applied", createdAt: new Date().toISOString() },
  ];
  const notifications = [
    { _id: "n1", userId: seeker._id, title: "Welcome to HireAI", message: "Your account is ready.", read: false },
    { _id: "n2", userId: employer._id, title: "New application", message: "Hina applied for Software Engineer.", read: false },
  ];
  const messages = [
    { _id: "m1", from: employer, to: seeker, body: "Are you available for an interview?", createdAt: new Date().toISOString() },
  ];

  function auth(req, res, next) {
    const header = req.headers.authorization || "";
    const raw = header.startsWith("Bearer ") ? header.slice(7) : "";
    if (!raw) return res.status(401).json({ message: "Login required" });
    try {
      const payload = jwt.verify(raw, process.env.JWT_SECRET || "hireai-dev-secret");
      req.user = users.find((u) => u._id === payload.id);
      if (!req.user || !req.user.isActive) return res.status(401).json({ message: "Invalid account" });
      next();
    } catch {
      res.status(401).json({ message: "Invalid token" });
    }
  }

  app.post("/api/auth/register", (req, res) => {
    const { firstName, lastName, email, password: pass, role } = req.body;
    if (users.some((u) => u.email === String(email).toLowerCase())) {
      return res.status(400).json({ message: "Email already registered" });
    }
    const user = {
      _id: id(),
      firstName,
      lastName,
      email: String(email).toLowerCase(),
      password: bcrypt.hashSync(pass, 8),
      role: role === "employer" ? "employer" : "job_seeker",
      savedJobs: [],
      jobAlerts: [],
      skills: [],
      isActive: true,
    };
    users.push(user);
    res.status(201).json({ token: tokenFor(user), user: publicUser(user) });
  });

  app.post("/api/auth/login", (req, res) => {
    const user = users.find((u) => u.email === String(req.body.email || "").toLowerCase());
    if (!user || !bcrypt.compareSync(req.body.password || "", user.password)) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    res.json({ token: tokenFor(user), user: publicUser(user) });
  });

  app.get("/api/auth/me", auth, (req, res) => res.json({ user: publicUser(req.user) }));

  app.get("/api/jobs", (req, res) => {
    let list = jobs.filter((j) => j.status === "approved");
    const { q, location, company, featured } = req.query;
    if (q) list = list.filter((j) => `${j.title} ${j.companyName} ${j.skills.join(" ")}`.toLowerCase().includes(String(q).toLowerCase()));
    if (location) list = list.filter((j) => j.location.toLowerCase().includes(String(location).toLowerCase()));
    if (company) list = list.filter((j) => j.companyName.toLowerCase().includes(String(company).toLowerCase()));
    if (featured === "true") list = list.slice(0, 4);
    res.json({ jobs: list });
  });

  app.get("/api/jobs/mine", auth, (req, res) => {
    res.json({ jobs: jobs.filter((j) => j.employerId === req.user._id) });
  });

  app.get("/api/jobs/:id", (req, res) => {
    const job = jobs.find((j) => j._id === req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json({ job });
  });

  app.post("/api/jobs", auth, (req, res) => {
    const job = {
      ...req.body,
      _id: id(),
      employerId: req.user._id,
      companyName: req.body.companyName || "My Company",
      requirements: String(req.body.requirements || "").split("\n").filter(Boolean),
      responsibilities: String(req.body.responsibilities || "").split("\n").filter(Boolean),
      skills: String(req.body.skills || "").split(",").map((s) => s.trim()).filter(Boolean),
      status: "approved",
      createdAt: new Date().toISOString(),
      salaryLabel: `PKR ${req.body.salaryMin || 0} - ${req.body.salaryMax || 0}`,
      postedDaysAgo: 0,
    };
    jobs.unshift(job);
    res.status(201).json({ job });
  });

  app.delete("/api/jobs/:id", auth, (req, res) => {
    const index = jobs.findIndex((j) => j._id === req.params.id);
    if (index >= 0) jobs.splice(index, 1);
    res.json({ ok: true });
  });

  app.post("/api/jobs/:id/save", auth, (req, res) => {
    const exists = req.user.savedJobs.includes(req.params.id);
    req.user.savedJobs = exists
      ? req.user.savedJobs.filter((item) => item !== req.params.id)
      : [...req.user.savedJobs, req.params.id];
    res.json({ saved: !exists, savedJobs: req.user.savedJobs });
  });

  app.post("/api/jobs/:id/report", auth, (req, res) => {
    const job = jobs.find((j) => j._id === req.params.id);
    if (job) job.reported = true;
    res.json({ ok: true });
  });

  app.post("/api/applications", auth, (req, res) => {
    const job = jobs.find((j) => j._id === req.body.jobId);
    if (!job) return res.status(404).json({ message: "Job not found" });
    if (applications.some((a) => a.jobId._id === job._id && a.applicantId._id === req.user._id)) {
      return res.status(400).json({ message: "You already applied to this job" });
    }
    const application = {
      _id: id(),
      jobId: job,
      applicantId: req.user,
      employerId: job.employerId,
      coverLetter: req.body.coverLetter || "",
      status: "applied",
    };
    applications.unshift(application);
    notifications.unshift({ _id: id(), userId: job.employerId, title: "New application", message: `${req.user.firstName} applied for ${job.title}`, read: false });
    res.status(201).json({ application });
  });

  app.get("/api/applications/my", auth, (req, res) => {
    res.json({ applications: applications.filter((a) => a.applicantId._id === req.user._id) });
  });

  app.get("/api/applications/employer", auth, (req, res) => {
    let list = applications.filter((a) => a.employerId === req.user._id);
    if (req.query.status) list = list.filter((a) => a.status === req.query.status);
    res.json({ applications: list });
  });

  app.put("/api/applications/:id/status", auth, (req, res) => {
    const application = applications.find((a) => a._id === req.params.id);
    if (!application) return res.status(404).json({ message: "Application not found" });
    application.status = req.body.status;
    notifications.unshift({ _id: id(), userId: application.applicantId._id, title: "Application update", message: `Status is now ${application.status}`, read: false });
    res.json({ application });
  });

  app.get("/api/users/profile", auth, (req, res) => res.json({ user: publicUser(req.user) }));
  app.put("/api/users/profile", auth, (req, res) => {
    Object.assign(req.user, req.body);
    res.json({ user: publicUser(req.user) });
  });
  app.get("/api/users/saved-jobs", auth, (req, res) => {
    res.json({ jobs: jobs.filter((j) => req.user.savedJobs.includes(j._id)) });
  });
  app.get("/api/users/stats", auth, (req, res) => {
    const mine = applications.filter((a) => a.applicantId._id === req.user._id);
    res.json({
      applied: mine.length,
      saved: req.user.savedJobs.length,
      pending: mine.filter((a) => ["applied", "under_review"].includes(a.status)).length,
      interviews: mine.filter((a) => a.status === "interview").length,
    });
  });
  app.post("/api/users/alerts", auth, (req, res) => {
    req.user.jobAlerts.push({ _id: id(), title: req.body.title, location: req.body.location || "", active: true });
    res.status(201).json({ jobAlerts: req.user.jobAlerts });
  });
  app.put("/api/users/alerts/:id", auth, (req, res) => {
    const alert = req.user.jobAlerts.find((a) => a._id === req.params.id);
    if (alert) alert.active = !alert.active;
    res.json({ jobAlerts: req.user.jobAlerts });
  });
  app.post("/api/users/resume", auth, (req, res) => {
    req.user.resume = "uploaded-resume.pdf";
    res.json({ user: publicUser(req.user), resume: req.user.resume });
  });
  app.post("/api/users/avatar", auth, (req, res) => {
    req.user.profileImage = "";
    res.json({ user: publicUser(req.user) });
  });

  app.get("/api/companies", (_req, res) => res.json({ companies }));
  app.get("/api/companies/mine", auth, (req, res) => {
    let company = companies.find((c) => c.employerId === req.user._id);
    if (!company) {
      company = { _id: id(), name: `${req.user.firstName} Company`, employerId: req.user._id, location: "Pakistan", industry: "IT & Software", about: "", website: "" };
      companies.push(company);
    }
    res.json({ company });
  });
  app.put("/api/companies/mine", auth, (req, res) => {
    let company = companies.find((c) => c.employerId === req.user._id);
    if (!company) {
      company = { _id: id(), employerId: req.user._id };
      companies.push(company);
    }
    Object.assign(company, req.body);
    res.json({ company });
  });

  app.get("/api/admin/stats", auth, (_req, res) => {
    res.json({
      users: users.filter((u) => u.role === "job_seeker").length,
      employers: users.filter((u) => u.role === "employer").length,
      jobs: jobs.length,
      applications: applications.length,
    });
  });
  app.get("/api/admin/users", auth, (req, res) => {
    res.json({ users: users.filter((u) => !req.query.role || u.role === req.query.role).map(publicUser) });
  });
  app.put("/api/admin/users/:id/toggle", auth, (req, res) => {
    const user = users.find((u) => u._id === req.params.id);
    if (user) user.isActive = !user.isActive;
    res.json({ user: publicUser(user) });
  });
  app.put("/api/admin/users/:id/approve", auth, (req, res) => {
    const user = users.find((u) => u._id === req.params.id);
    if (user) user.isApproved = true;
    res.json({ user: publicUser(user) });
  });
  app.get("/api/admin/jobs", auth, (req, res) => {
    res.json({ jobs: req.query.reported === "true" ? jobs.filter((j) => j.reported) : jobs });
  });
  app.put("/api/admin/jobs/:id", auth, (req, res) => {
    const job = jobs.find((j) => j._id === req.params.id);
    if (job) Object.assign(job, req.body);
    res.json({ job });
  });
  app.delete("/api/admin/jobs/:id", auth, (req, res) => {
    const index = jobs.findIndex((j) => j._id === req.params.id);
    if (index >= 0) jobs.splice(index, 1);
    res.json({ ok: true });
  });
  app.get("/api/admin/applications", auth, (_req, res) => res.json({ applications }));

  app.get("/api/messages", auth, (req, res) => {
    const mine = messages.filter((m) => m.from._id === req.user._id || m.to._id === req.user._id);
    const threads = [];
    mine.forEach((msg) => {
      const other = msg.from._id === req.user._id ? msg.to : msg.from;
      let thread = threads.find((t) => t.user._id === other._id);
      if (!thread) {
        thread = { user: publicUser(other), lastMessage: msg.body, messages: [] };
        threads.push(thread);
      }
      thread.messages.push(msg);
    });
    res.json({ threads });
  });
  app.post("/api/messages", auth, (req, res) => {
    const to = users.find((u) => u._id === req.body.to);
    const message = { _id: id(), from: req.user, to, body: req.body.body, createdAt: new Date().toISOString() };
    messages.unshift(message);
    res.status(201).json({ message });
  });
  app.get("/api/notifications", auth, (req, res) => {
    res.json({ notifications: notifications.filter((n) => n.userId === req.user._id) });
  });
  app.put("/api/notifications/read", auth, (req, res) => {
    notifications.forEach((n) => {
      if (n.userId === req.user._id) n.read = true;
    });
    res.json({ ok: true });
  });

  console.log("[demo] In-memory API ready. Login: hina@example.com / password123");
}

module.exports = { registerDemoApi };
