import { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { api } from "../../lib/api.js";

export default function SeekerHome() {
  const { profile } = useOutletContext();
  const [stats, setStats] = useState({ applied: 0, saved: 0, pending: 0, interviews: 0 });
  const [apps, setApps] = useState([]);

  useEffect(() => {
    api("/api/users/stats").then(setStats).catch(() => {});
    api("/api/applications/my").then((data) => setApps(data.applications || [])).catch(() => {});
  }, []);

  return (
    <>
      <div className="welcome-row">
        <div>
          <h2>Welcome {profile?.firstName}</h2>
          <p>Track applications, saved roles, and upcoming interviews from one place.</p>
        </div>
        <Link className="btn btn-primary" to="/jobs">Browse jobs</Link>
      </div>
      <section className="stat-grid">
        <article className="stat-card"><span>Applied Jobs</span><strong>{stats.applied}</strong></article>
        <article className="stat-card"><span>Saved Jobs</span><strong>{stats.saved}</strong></article>
        <article className="stat-card"><span>Pending</span><strong>{stats.pending}</strong></article>
        <article className="stat-card"><span>Interviews</span><strong>{stats.interviews}</strong></article>
      </section>
      <section className="dash-card">
        <div className="card-head">
          <h3>Recent applications</h3>
          <Link className="btn btn-text" to="/dashboard/applications">View all</Link>
        </div>
        {apps.slice(0, 5).map((item) => (
          <article className="item-row" key={item._id}>
            <div>
              <h4>{item.jobId?.title || "Job"}</h4>
              <p>{item.jobId?.companyName}</p>
            </div>
            <span className="status">{item.status.replace("_", " ")}</span>
          </article>
        ))}
        {!apps.length ? <p className="muted">No applications yet.</p> : null}
      </section>
    </>
  );
}
