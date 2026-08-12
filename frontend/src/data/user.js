export const DEMO_USER = {
  _id: "usr_hina_001",
  firstName: "Hina",
  lastName: "Naveed",
  email: "hina@example.com",
  phone: "03001234567",
  profileImage: "",
  role: "job_seeker",
  dateOfBirth: "2003-05-14",
  gender: "female",
  city: "Faisalabad",
  country: "Pakistan",
  address: "Faisalabad, Punjab",
  bio: "Computer Science student and aspiring software developer.",
  skills: ["HTML", "CSS", "JavaScript", "React", "Python"],
  education: [
    {
      school: "Government College University",
      degree: "BS Computer Science",
      field: "Computer Science",
      startYear: 2022,
      endYear: 2026,
    },
  ],
  experience: [
    {
      title: "Frontend Intern",
      company: "Local Tech Studio",
      startDate: "2025-06",
      endDate: "2025-09",
      description: "Built responsive pages with HTML, CSS, and JavaScript.",
    },
  ],
  certifications: [
    {
      name: "Responsive Web Design",
      issuer: "freeCodeCamp",
      year: 2025,
    },
  ],
  languages: ["English", "Urdu"],
  resume: "Hina_Naveed_CV.pdf",
  linkedinUrl: "https://linkedin.com/in/hinanaveed",
  githubUrl: "https://github.com/hinanaveed",
  portfolioUrl: "https://hinanaveed.dev",
  isVerified: true,
  isActive: true,
  createdAt: "2026-08-01T00:00:00.000Z",
  updatedAt: "2026-08-12T00:00:00.000Z",
};

export function fullName(user) {
  return [user?.firstName, user?.lastName].filter(Boolean).join(" ").trim() || "Hina Naveed";
}

export function initials(user) {
  const first = user?.firstName?.[0] || "H";
  const last = user?.lastName?.[0] || "N";
  return (first + last).toUpperCase();
}

export function normalize(raw) {
  if (!raw || typeof raw !== "object") return { ...DEMO_USER };

  const location = raw.location || {};
  const social = raw.socialLinks || {};
  let firstName = raw.firstName;
  let lastName = raw.lastName;

  if (!firstName && raw.name) {
    const parts = String(raw.name).trim().split(/\s+/);
    firstName = parts[0];
    lastName = parts.slice(1).join(" ");
  }

  return {
    ...DEMO_USER,
    ...raw,
    firstName: firstName || DEMO_USER.firstName,
    lastName: lastName || DEMO_USER.lastName,
    role: raw.role === "jobseeker" ? "job_seeker" : raw.role || DEMO_USER.role,
    city: raw.city || location.city || DEMO_USER.city,
    country: raw.country || location.country || DEMO_USER.country,
    linkedinUrl: raw.linkedinUrl || social.linkedin || DEMO_USER.linkedinUrl,
    githubUrl: raw.githubUrl || social.github || DEMO_USER.githubUrl,
    portfolioUrl: raw.portfolioUrl || social.portfolio || DEMO_USER.portfolioUrl,
    skills: Array.isArray(raw.skills) ? raw.skills : DEMO_USER.skills,
    education: Array.isArray(raw.education) ? raw.education : DEMO_USER.education,
    experience: Array.isArray(raw.experience) ? raw.experience : DEMO_USER.experience,
    certifications: Array.isArray(raw.certifications) ? raw.certifications : DEMO_USER.certifications,
    languages: Array.isArray(raw.languages) ? raw.languages : DEMO_USER.languages,
    resume: raw.resume || raw.resumeName || DEMO_USER.resume,
  };
}
