import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function homeFor(role) {
  if (role === "admin") return "/admin";
  if (role === "employer") return "/employer";
  return "/dashboard";
}

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [alert, setAlert] = useState("");
  const [form, setForm] = useState({ email: "hina@example.com", password: "password123" });

  function onChange(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    try {
      const user = await login(form);
      setAlert(`Welcome back, ${user.firstName}.`);
      navigate(homeFor(user.role));
    } catch (error) {
      setAlert(error.message);
    }
  }

  return (
    <div className="auth-page">
      <aside className="auth-visual">
        <Link className="logo" to="/">Hire<span>AI</span></Link>
        <div className="auth-copy">
          <h1>Welcome back to smarter hiring.</h1>
          <p>Demo accounts are ready for seeker, employer, and admin.</p>
        </div>
        <p>hina@example.com · employer@example.com · admin@example.com</p>
      </aside>
      <main className="auth-panel">
        <div className="auth-card">
          <h2>Login</h2>
          <p>Password for all demo users: password123</p>
          {alert ? <div className="auth-alert is-visible">{alert}</div> : null}
          <form className="form-stack" onSubmit={onSubmit}>
            <div className="form-field">
              <label htmlFor="email">Email</label>
              <input className="input" id="email" name="email" type="email" required value={form.email} onChange={onChange} />
            </div>
            <div className="form-field">
              <label htmlFor="password">Password</label>
              <input className="input" id="password" name="password" type="password" required value={form.password} onChange={onChange} />
            </div>
            <button className="btn btn-primary btn-block" type="submit">Login</button>
          </form>
          <p className="auth-switch">New here? <Link to="/register">Create an account</Link></p>
        </div>
      </main>
    </div>
  );
}
