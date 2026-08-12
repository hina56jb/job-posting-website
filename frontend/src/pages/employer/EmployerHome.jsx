import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../lib/api.js";

export default function EmployerHome() {
  const [jobs, setJobs] = useState([]);
  const [apps, setApps] = useState([]);

  useEffect(() => {
    api("/api/jobs/mine").then((data) => setJobs(data.jobs || [])).catch(() => {});
    api("/api/applications/employer").then((data) => setApps(data.applications || [])).catch(() => {});
  }, []);

  return (
    <>
      <div className="welcome-row">
        <div>
          <h2>Employer Dashboard</h2>
          <p>Post jobs and manage applicants.</p>
        </div>
        <Link className="btn btn-primary" to="/employer/jobs/new">Post New Job</Link>
      </div>
      <section className="stat-grid">
        <article className="stat-card"><span>Total Jobs</span><strong>{jobs.length}</strong></article>
        <article className="stat-card"><span>Applications</span><strong>{apps.length}</strong></article>
        <article className="stat-card"><span>Shortlisted</span><strong>{apps.filter((a) => a.status === "shortlisted").length}</strong></article>
        <article className="stat-card"><span>Interviews</span><strong>{apps.filter((a) => a.status === "interview").length}</strong></article>
      </section>
    </>
  );
}
