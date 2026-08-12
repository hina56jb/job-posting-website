import { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { api } from "../../lib/api.js";

export default function EmployerJobs() {
  const { showToast } = useOutletContext();
  const [jobs, setJobs] = useState([]);

  function load() {
    api("/api/jobs/mine").then((data) => setJobs(data.jobs || [])).catch(() => {});
  }
  useEffect(load, []);

  async function remove(id) {
    await api(`/api/jobs/${id}`, { method: "DELETE" });
    showToast("Job deleted.");
    load();
  }

  return (
    <section className="dash-card">
      <div className="card-head">
        <h3>My Jobs</h3>
        <Link className="btn btn-primary" to="/employer/jobs/new">Post New Job</Link>
      </div>
      {jobs.map((job) => (
        <article className="item-row" key={job._id}>
          <div>
            <h4>{job.title}</h4>
            <p>{job.companyName} · {job.location} · {job.status}</p>
          </div>
          <button className="btn btn-ghost" type="button" onClick={() => remove(job._id)}>Delete</button>
        </article>
      ))}
    </section>
  );
}
