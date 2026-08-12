import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { api } from "../../lib/api.js";
import { useAuth } from "../../context/AuthContext.jsx";

export default function JobAlerts() {
  const { profile, showToast } = useOutletContext();
  const { refresh } = useAuth();
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const alerts = profile?.jobAlerts || [];

  async function create(event) {
    event.preventDefault();
    await api("/api/users/alerts", { method: "POST", body: JSON.stringify({ title, location }) });
    await refresh();
    setTitle("");
    setLocation("");
    showToast("Alert created.");
  }

  async function toggle(id) {
    await api(`/api/users/alerts/${id}`, { method: "PUT" });
    await refresh();
  }

  return (
    <>
      <section className="dash-card">
        <h3>Create a job alert</h3>
        <form className="form-grid" onSubmit={create}>
          <input className="input" required placeholder="Job title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <input className="input" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
          <button className="btn btn-primary" type="submit">Save alert</button>
        </form>
      </section>
      <section className="dash-card">
        <h3>Active alerts</h3>
        {alerts.map((alert) => (
          <article className="item-row" key={alert._id}>
            <div>
              <h4>{alert.title}</h4>
              <p>{alert.location || "Any location"}</p>
            </div>
            <button className="btn btn-ghost" type="button" onClick={() => toggle(alert._id)}>
              {alert.active ? "Disable" : "Enable"}
            </button>
          </article>
        ))}
      </section>
    </>
  );
}
