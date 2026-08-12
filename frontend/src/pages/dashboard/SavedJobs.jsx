import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, normalizeJob } from "../../lib/api.js";

export default function SavedJobs() {
  const [jobs, setJobs] = useState([]);
  useEffect(() => {
    api("/api/users/saved-jobs").then((data) => setJobs((data.jobs || []).map(normalizeJob))).catch(() => {});
  }, []);

  return (
    <section className="dash-card">
      <h3>Jobs you saved</h3>
      {jobs.map((job) => (
        <article className="item-row" key={job.id}>
          <div>
            <h4>{job.title}</h4>
            <p>{job.company} · {job.salaryLabel}</p>
          </div>
          <Link className="btn btn-ghost" to={`/jobs/${job.id}`}>View Job</Link>
        </article>
      ))}
      {!jobs.length ? <p className="muted">No saved jobs yet.</p> : null}
    </section>
  );
}
