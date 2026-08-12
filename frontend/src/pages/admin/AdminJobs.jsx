import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { api } from "../../lib/api.js";

export default function AdminJobs({ reported }) {
  const { showToast } = useOutletContext();
  const [jobs, setJobs] = useState([]);

  function load() {
    const q = reported ? "?reported=true" : "";
    api(`/api/admin/jobs${q}`).then((data) => setJobs(data.jobs || [])).catch(() => {});
  }
  useEffect(load, [reported]);

  async function moderate(id, status) {
    await api(`/api/admin/jobs/${id}`, { method: "PUT", body: JSON.stringify({ status, reported: false }) });
    showToast("Job updated.");
    load();
  }

  async function remove(id) {
    await api(`/api/admin/jobs/${id}`, { method: "DELETE" });
    showToast("Job deleted.");
    load();
  }

  return (
    <section className="dash-card">
      <h3>{reported ? "Reported jobs" : "All jobs"}</h3>
      {jobs.map((job) => (
        <article className="item-row" key={job._id}>
          <div>
            <h4>{job.title}</h4>
            <p>{job.companyName} · {job.status}{job.reported ? " · reported" : ""}</p>
          </div>
          <div style={{ display: "flex", gap: "0.4rem" }}>
            <button className="btn btn-ghost" type="button" onClick={() => moderate(job._id, "approved")}>Approve</button>
            <button className="btn btn-ghost" type="button" onClick={() => remove(job._id)}>Delete</button>
          </div>
        </article>
      ))}
    </section>
  );
}
