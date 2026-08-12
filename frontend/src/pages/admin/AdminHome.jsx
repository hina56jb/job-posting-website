import { useEffect, useState } from "react";
import { api } from "../../lib/api.js";

export default function AdminHome() {
  const [stats, setStats] = useState({ users: 0, employers: 0, jobs: 0, applications: 0 });
  useEffect(() => {
    api("/api/admin/stats").then(setStats).catch(() => {});
  }, []);

  return (
    <section className="stat-grid">
      <article className="stat-card"><span>Users</span><strong>{stats.users}</strong></article>
      <article className="stat-card"><span>Employers</span><strong>{stats.employers}</strong></article>
      <article className="stat-card"><span>Jobs</span><strong>{stats.jobs}</strong></article>
      <article className="stat-card"><span>Applications</span><strong>{stats.applications}</strong></article>
    </section>
  );
}
