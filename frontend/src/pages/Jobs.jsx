import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import JobRow from "../components/JobRow.jsx";
import { api, normalizeJob } from "../lib/api.js";

const JOB_TYPES = ["Full Time", "Part Time", "Remote", "Internship", "Contract"];
const EXPERIENCE = ["Fresher", "1-2 Years", "3-5 Years", "5+ Years"];

export default function Jobs() {
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get("q") || "");
  const [location, setLocation] = useState(params.get("location") || "");
  const [company, setCompany] = useState(params.get("company") || "");
  const [types, setTypes] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [salaryMin, setSalaryMin] = useState("");
  const [salaryMax, setSalaryMax] = useState("");
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const query = new URLSearchParams();
    if (q) query.set("q", q);
    if (location) query.set("location", location);
    if (company) query.set("company", company);
    if (types[0]) query.set("type", types[0]);
    if (experiences[0]) query.set("experience", experiences[0]);
    if (salaryMin) query.set("salaryMin", salaryMin);
    if (salaryMax) query.set("salaryMax", salaryMax);
    api(`/api/jobs?${query.toString()}`)
      .then((data) => setJobs((data.jobs || []).map(normalizeJob)))
      .catch(() => setJobs([]));
  }, [q, location, company, types, experiences, salaryMin, salaryMax]);

  function toggle(list, value, setter) {
    setter(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  }

  function search(event) {
    event.preventDefault();
    const next = new URLSearchParams();
    if (q) next.set("q", q);
    if (location) next.set("location", location);
    if (company) next.set("company", company);
    setParams(next);
  }

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <h1>Find jobs</h1>
          <p>Search by title, location, and company — then refine with filters.</p>
        </div>
      </section>
      <div className="container jobs-layout">
        <aside className="filters">
          <h2>Filters</h2>
          <div className="filter-group">
            <h3>Job type</h3>
            {JOB_TYPES.map((type) => (
              <label className="check" key={type}>
                <input type="checkbox" checked={types.includes(type)} onChange={() => toggle(types, type, setTypes)} /> {type}
              </label>
            ))}
          </div>
          <div className="filter-group">
            <h3>Salary (PKR)</h3>
            <div className="range-row">
              <input className="input" type="number" placeholder="Min" value={salaryMin} onChange={(e) => setSalaryMin(e.target.value)} />
              <input className="input" type="number" placeholder="Max" value={salaryMax} onChange={(e) => setSalaryMax(e.target.value)} />
            </div>
          </div>
          <div className="filter-group">
            <h3>Experience</h3>
            {EXPERIENCE.map((item) => (
              <label className="check" key={item}>
                <input type="checkbox" checked={experiences.includes(item)} onChange={() => toggle(experiences, item, setExperiences)} /> {item}
              </label>
            ))}
          </div>
        </aside>
        <section>
          <form className="search-bar" onSubmit={search}>
            <input className="input" placeholder="Job title" value={q} onChange={(e) => setQ(e.target.value)} />
            <input className="input" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
            <input className="input" placeholder="Company" value={company} onChange={(e) => setCompany(e.target.value)} />
            <button className="btn btn-primary" type="submit">Search</button>
          </form>
          <div className="results-meta">
            <span>{jobs.length} jobs found</span>
            <span>Live from HireAI API</span>
          </div>
          <div className="featured-wrap">
            {jobs.length ? jobs.map((job) => <JobRow key={job.id} job={job} />) : <div className="empty-state">No jobs match your search.</div>}
          </div>
        </section>
      </div>
    </main>
  );
}
