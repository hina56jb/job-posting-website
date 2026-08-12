import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

export default function Settings() {
  const { profile, showToast } = useOutletContext();
  const { updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState(profile?.email || "");

  function onSubmit(event) {
    event.preventDefault();
    updateUser({ email });
    showToast("Settings saved on this device.");
  }

  return (
    <section className="dash-card">
      <h3>Account</h3>
      <form className="form-stack" onSubmit={onSubmit}>
        <div className="form-field">
          <label htmlFor="settings-email">Email</label>
          <input className="input" id="settings-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="password">New password</label>
          <input className="input" id="password" type="password" placeholder="Leave blank to keep current" />
        </div>
        <label className="check">
          <input type="checkbox" defaultChecked /> Email me job alerts
        </label>
        <label className="check">
          <input type="checkbox" defaultChecked /> Application status updates
        </label>
        <label className="check">
          <input type="checkbox" defaultChecked /> Message notifications
        </label>
        <button className="btn btn-primary" type="submit">
          Save settings
        </button>
        <button
          className="btn btn-ghost"
          type="button"
          onClick={() => {
            logout();
            navigate("/login");
          }}
        >
          Logout
        </button>
      </form>
    </section>
  );
}
