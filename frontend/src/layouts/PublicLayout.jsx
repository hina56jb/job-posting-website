import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function PublicLayout() {
  const { isLoggedIn, user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    setOpen(false);
    navigate("/login");
  }

  return (
    <>
      <header className="site-header">
        <div className={`container nav ${open ? "is-open" : ""}`}>
          <Link className="logo" to="/">
            Hire<span>AI</span>
          </Link>
          <button
            className="nav-toggle"
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span></span>
          </button>
          <nav className="nav-links" aria-label="Primary">
            <NavLink to="/" end className={({ isActive }) => (isActive ? "is-active" : "")}>
              Home
            </NavLink>
            <NavLink to="/jobs" className={({ isActive }) => (isActive ? "is-active" : "")}>
              Find Jobs
            </NavLink>
            <NavLink to="/companies" className={({ isActive }) => (isActive ? "is-active" : "")}>
              Companies
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => (isActive ? "is-active" : "")}>
              About
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? "is-active" : "")}>
              Contact
            </NavLink>
          </nav>
          <div className="nav-actions">
            {isLoggedIn ? (
              <>
                <Link className="btn btn-text" to={user.role === "admin" ? "/admin" : user.role === "employer" ? "/employer" : "/dashboard"}>
                  Dashboard
                </Link>
                <Link className="btn btn-ghost" to={user.role === "employer" ? "/employer/jobs/new" : user.role === "admin" ? "/admin" : "/dashboard"}>
                  {user.role === "employer" ? "Post a Job" : "My Account"}
                </Link>
                <button className="btn btn-primary" type="button" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link className="btn btn-text" to="/login">
                  Login
                </Link>
                <Link className="btn btn-ghost" to="/register">
                  Register
                </Link>
                <Link className="btn btn-primary" to="/register">
                  Post a Job
                </Link>
              </>
            )}
          </div>
        </div>
      </header>
      <Outlet />
      <footer className="site-footer" id="contact">
        <div className="container footer-grid">
          <div>
            <Link className="logo" to="/">
              Hire<span>AI</span>
            </Link>
            <p>AI-powered recruitment for modern careers and hiring teams.</p>
          </div>
          <div>
            <h4>Product</h4>
            <Link to="/jobs">Find Jobs</Link>
            <Link to="/register">Post a Job</Link>
            <Link to="/register">For Employers</Link>
          </div>
          <div>
            <h4>Company</h4>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            {isLoggedIn ? (
              <button className="btn btn-text" type="button" onClick={handleLogout}>
                Logout
              </button>
            ) : (
              <Link to="/login">Login</Link>
            )}
          </div>
          <div>
            <h4>Contact</h4>
            <a href="mailto:hello@hireai.local">hello@hireai.local</a>
            <span>Lahore, Pakistan</span>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© 2026 HireAI. React frontend — sample data only.</p>
        </div>
      </footer>
    </>
  );
}
