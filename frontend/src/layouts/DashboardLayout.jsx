import { useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const NAV = [
  { to: "/dashboard", label: "Dashboard Home", end: true },
  { to: "/dashboard/profile", label: "My Profile" },
  { to: "/dashboard/resume", label: "My Resume" },
  { to: "/dashboard/saved-jobs", label: "Saved Jobs" },
  { to: "/dashboard/applications", label: "Applied Jobs" },
  { to: "/dashboard/job-alerts", label: "Job Alerts" },
  { to: "/dashboard/messages", label: "Messages" },
  { to: "/dashboard/notifications", label: "Notifications" },
  { to: "/dashboard/settings", label: "Settings" },
];

const TITLES = {
  "/dashboard": "Dashboard",
  "/dashboard/profile": "My Profile",
  "/dashboard/resume": "My Resume",
  "/dashboard/saved-jobs": "Saved Jobs",
  "/dashboard/applications": "Applied Jobs",
  "/dashboard/job-alerts": "Job Alerts",
  "/dashboard/messages": "Messages",
  "/dashboard/notifications": "Notifications",
  "/dashboard/settings": "Settings",
};

export default function DashboardLayout() {
  const { profile, initials, fullName, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  function showToast(message) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="dash-body">
      <div className={`dash-overlay ${open ? "is-open" : ""}`} onClick={() => setOpen(false)} />
      <div className="dash-shell">
        <aside className={`dash-sidebar ${open ? "is-open" : ""}`}>
          <Link className="logo" to="/">
            Hire<span>AI</span>
          </Link>
          <div className="dash-user-chip">
            <div className="avatar">{initials}</div>
            <div>
              <strong>{fullName}</strong>
              <small>Job Seeker</small>
            </div>
          </div>
          <nav className="dash-nav" aria-label="User dashboard">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => (isActive ? "is-active" : "")}
                onClick={() => setOpen(false)}
              >
                <span className="nav-mark">{item.label.slice(0, 2).toUpperCase()}</span>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="dash-logout">
            <button className="btn btn-ghost btn-block" type="button" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </aside>
        <div className="dash-main">
          <header className="dash-topbar">
            <div className="topbar-title">
              <button className="icon-btn sidebar-toggle" type="button" onClick={() => setOpen(true)}>
                ☰
              </button>
              <h1>{TITLES[location.pathname] || "Dashboard"}</h1>
            </div>
            <div className="dash-top-actions">
              <Link className="btn btn-ghost" to="/jobs">
                Find Jobs
              </Link>
              <Link className="icon-btn" to="/dashboard/notifications" aria-label="Notifications">
                N<span className="dot" />
              </Link>
              <Link className="icon-btn" to="/dashboard/profile" aria-label="Profile">
                {initials}
              </Link>
            </div>
          </header>
          <main className="dash-content">
            <Outlet context={{ profile, showToast }} />
          </main>
        </div>
      </div>
      <div className={`toast ${toast ? "is-visible" : ""}`} role="status">
        {toast}
      </div>
    </div>
  );
}
