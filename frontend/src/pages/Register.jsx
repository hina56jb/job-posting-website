import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [alert, setAlert] = useState("");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirm: "",
    role: "job_seeker",
  });

  function onChange(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    if (form.password !== form.confirm) {
      setAlert("Passwords do not match.");
      return;
    }
    try {
      const user = await register(form);
      navigate(user.role === "employer" ? "/employer" : "/dashboard");
    } catch (error) {
      setAlert(error.message);
    }
  }

  return (
    <div className="auth-page">
      <aside className="auth-visual">
        <Link className="logo" to="/">Hire<span>AI</span></Link>
        <div className="auth-copy">
          <h1>Start your HireAI journey.</h1>
          <p>Create a seeker profile or an employer account.</p>
        </div>
      </aside>
      <main className="auth-panel">
        <div className="auth-card">
          <h2>Create account</h2>
          {alert ? <div className="auth-alert is-visible">{alert}</div> : null}
          <form className="form-stack" onSubmit={onSubmit}>
            <div className="role-picker">
              <label className="role-option">
                <input type="radio" name="role" value="job_seeker" checked={form.role === "job_seeker"} onChange={onChange} />
                <span><strong>Find a job</strong><small>Job seeker</small></span>
              </label>
              <label className="role-option">
                <input type="radio" name="role" value="employer" checked={form.role === "employer"} onChange={onChange} />
                <span><strong>Hire talent</strong><small>Employer</small></span>
              </label>
            </div>
            <input className="input" name="firstName" required placeholder="First name" value={form.firstName} onChange={onChange} />
            <input className="input" name="lastName" required placeholder="Last name" value={form.lastName} onChange={onChange} />
            <input className="input" name="email" type="email" required placeholder="Email" value={form.email} onChange={onChange} />
            <input className="input" name="password" type="password" required minLength={6} placeholder="Password" value={form.password} onChange={onChange} />
            <input className="input" name="confirm" type="password" required minLength={6} placeholder="Confirm password" value={form.confirm} onChange={onChange} />
            <button className="btn btn-primary btn-block" type="submit">Create account</button>
          </form>
          <p className="auth-switch">Already registered? <Link to="/login">Login</Link></p>
        </div>
      </main>
    </div>
  );
}
