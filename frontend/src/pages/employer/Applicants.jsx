import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { api } from "../../lib/api.js";

const STATUSES = ["applied", "under_review", "shortlisted", "interview", "selected", "rejected"];

export default function Applicants({ status }) {
  const { showToast } = useOutletContext();
  const [apps, setApps] = useState([]);

  function load() {
    const q = status ? `?status=${status}` : "";
    api(`/api/applications/employer${q}`).then((data) => setApps(data.applications || [])).catch(() => {});
  }
  useEffect(load, [status]);

  async function update(id, next) {
    await api(`/api/applications/${id}/status`, { method: "PUT", body: JSON.stringify({ status: next }) });
    showToast("Status updated.");
    load();
  }

  return (
    <section className="dash-card">
      <h3>{status === "interview" ? "Interviews" : "Applicants"}</h3>
      {apps.map((item) => (
        <article className="item-row" key={item._id}>
          <div>
            <h4>{item.applicantId?.firstName} {item.applicantId?.lastName}</h4>
            <p>{item.jobId?.title} · {(item.applicantId?.skills || []).join(" | ")}</p>
          </div>
          <select className="select" value={item.status} onChange={(e) => update(item._id, e.target.value)}>
            {STATUSES.map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
          </select>
        </article>
      ))}
      {!apps.length ? <p className="muted">No applicants yet.</p> : null}
    </section>
  );
}
