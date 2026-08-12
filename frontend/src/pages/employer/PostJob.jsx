import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { api } from "../../lib/api.js";

export default function PostJob() {
  const { showToast } = useOutletContext();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    companyName: "",
    category: "IT & Software",
    location: "",
    jobType: "Full Time",
    workMode: "Remote",
    salaryMin: "",
    salaryMax: "",
    experience: "1-2 Years",
    description: "",
    requirements: "",
    responsibilities: "",
    skills: "",
  });

  function set(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function publish(event) {
    event.preventDefault();
    await api("/api/jobs", { method: "POST", body: JSON.stringify(form) });
    showToast("Job published.");
    navigate("/employer/jobs");
  }

  return (
    <section className="dash-card">
      <h3>Post a job</h3>
      <form className="form-stack" onSubmit={publish}>
        <div className="form-grid">
          <input className="input" required placeholder="Job title" value={form.title} onChange={(e) => set("title", e.target.value)} />
          <input className="input" placeholder="Company name" value={form.companyName} onChange={(e) => set("companyName", e.target.value)} />
          <input className="input" placeholder="Location" value={form.location} onChange={(e) => set("location", e.target.value)} />
          <select className="select" value={form.jobType} onChange={(e) => set("jobType", e.target.value)}>
            <option>Full Time</option><option>Part Time</option><option>Internship</option><option>Contract</option>
          </select>
          <input className="input" type="number" placeholder="Salary min" value={form.salaryMin} onChange={(e) => set("salaryMin", e.target.value)} />
          <input className="input" type="number" placeholder="Salary max" value={form.salaryMax} onChange={(e) => set("salaryMax", e.target.value)} />
          <textarea className="textarea full" placeholder="Description" value={form.description} onChange={(e) => set("description", e.target.value)} />
          <textarea className="textarea full" placeholder="Requirements (one per line)" value={form.requirements} onChange={(e) => set("requirements", e.target.value)} />
          <textarea className="textarea full" placeholder="Responsibilities (one per line)" value={form.responsibilities} onChange={(e) => set("responsibilities", e.target.value)} />
          <input className="input full" placeholder="Skills (comma separated)" value={form.skills} onChange={(e) => set("skills", e.target.value)} />
        </div>
        <button className="btn btn-primary" type="submit">Publish Job</button>
      </form>
    </section>
  );
}
