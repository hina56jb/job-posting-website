import { useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const CONFIG = {
  seeker: {
    label: "Job Seeker",
    home: "/dashboard",
    nav: [
      { to: "/dashboard", label: "Dashboard Home", end: true },
      { to: "/dashboard/profile", label: "My Profile" },
      { to: "/dashboard/resume", label: "My Resume" },
      { to: "/dashboard/saved-jobs", label: "Saved Jobs" },
      { to: "/dashboard/applications", label: "Applied Jobs" },
      { to: "/dashboard/job-alerts", label: "Job Alerts" },
      { to: "/dashboard/messages", label: "Messages" },
      { to: "/dashboard/notifications", label: "Notifications" },
      { to: "/dashboard/settings", label: "Settings" },
    ],
  },
  employer: {
    label: "Employer",
    home: "/employer",
    nav: [
      { to: "/employer", label: "Dashboard", end: true },
      { to: "/employer/company", label: "Company Profile" },
      { to: "/employer/jobs/new", label: "Post New Job" },
      { to: "/employer/jobs", label: "My Jobs" },
      { to: "/employer/applicants", label: "Applicants" },
      { to: "/employer/interviews", label: "Interviews" },
      { to: "/employer/messages", label: "Messages" },
      { to: "/employer/settings", label: "Settings" },
    ],
  },
  admin: {
    label: "Admin",
    home: "/admin",
    nav: [
      { to: "/admin", label: "Dashboard", end: true },
      { to: "/admin/users", label: "Users" },
      { to: "/admin/employers", label: "Employers" },
      { to: "/admin/jobs", label: "Jobs" },
      { to: "/admin/applications", label: "Applications" },
      { to: "/admin/categories", label: "Categories" },
      { to: "/admin/reports", label: "Reports" },
      { to: "/admin/settings", label: "Settings" },
    ],
  },
};

export default function RoleLayout({ variant }) {
  const config = CONFIG[variant];
  const { user, initials, fullName, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const current = config.nav.find((item) =>
    item.end ? location.pathname === item.to : location.pathname.startsWith(item.to)
  );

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
              <small>{config.label}</small>
            </div>
          </div>
          <nav className="dash-nav" aria-label={`${config.label} dashboard`}>
            {config.nav.map((item) => (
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
              <h1>{current?.label || "Dashboard"}</h1>
            </div>
            <div className="dash-top-actions">
              <Link className="btn btn-ghost" to="/jobs">
                Find Jobs
              </Link>
              <Link className="icon-btn" to={config.home} aria-label="Account">
                {initials}
              </Link>
              <button className="btn btn-primary" type="button" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </header>
          <main className="dash-content">
            <Outlet context={{ profile: user, showToast }} />
          </main>
        </div>
      </div>
      <div className={`toast ${toast ? "is-visible" : ""}`}>{toast}</div>
    </div>
  );
}
