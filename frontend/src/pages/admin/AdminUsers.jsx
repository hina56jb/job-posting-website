import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { api } from "../../lib/api.js";

export default function AdminUsers({ role }) {
  const { showToast } = useOutletContext();
  const [users, setUsers] = useState([]);

  function load() {
    api(`/api/admin/users?role=${role}`).then((data) => setUsers(data.users || [])).catch(() => {});
  }
  useEffect(load, [role]);

  async function toggle(id) {
    await api(`/api/admin/users/${id}/toggle`, { method: "PUT" });
    showToast("User updated.");
    load();
  }

  async function approve(id) {
    await api(`/api/admin/users/${id}/approve`, { method: "PUT" });
    showToast("Employer approved.");
    load();
  }

  return (
    <section className="dash-card">
      <h3>{role === "employer" ? "Employers" : "Users"}</h3>
      {users.map((user) => (
        <article className="item-row" key={user._id}>
          <div>
            <h4>{user.firstName} {user.lastName}</h4>
            <p>{user.email} · {user.isActive ? "Active" : "Blocked"}</p>
          </div>
          <div style={{ display: "flex", gap: "0.4rem" }}>
            {role === "employer" ? <button className="btn btn-ghost" type="button" onClick={() => approve(user._id)}>Approve</button> : null}
            <button className="btn btn-ghost" type="button" onClick={() => toggle(user._id)}>{user.isActive ? "Block" : "Unblock"}</button>
          </div>
        </article>
      ))}
    </section>
  );
}
