import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api, normalizeJob } from "../lib/api.js";
import { formatPosted } from "../lib/jobs.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function JobDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    api(`/api/jobs/${id}`)
      .then((data) => setJob(normalizeJob(data.job)))
      .catch(() => setJob(null));
  }, [id]);

  if (!job) {
    return (
      <main className="container" style={{ padding: "3rem 0" }}>
        <div className="empty-state">Job not found. <Link to="/jobs">Browse all jobs</Link></div>
      </main>
    );
  }

  async function apply(event) {
    event.preventDefault();
    if (!user) return navigate("/login");
    try {
      await api("/api/applications", {
        method: "POST",
        body: JSON.stringify({ jobId: job.id, coverLetter }),
      });
      setMessage("Application submitted.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function save() {
    if (!user) return navigate("/login");
    try {
      await api(`/api/jobs/${job.id}/save`, { method: "POST" });
      setMessage("Job saved.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <p><Link to="/jobs">← Back to jobs</Link></p>
          <h1>Job details</h1>
        </div>
      </section>
      <div className="container">
        <div className="details-layout">
          <article className="details-main">
            <div className="job-company">{job.company}</div>
            <h1>{job.title}</h1>
            <div className="details-facts">
              <span>{job.location}</span>
              <span>{job.type}</span>
              <span>{job.workMode}</span>
              <span>{job.salaryLabel}</span>
              <span>{formatPosted(job.postedDaysAgo)}</span>
            </div>
            <h2>Job Description</h2>
            <p>{job.description}</p>
            <h2>Requirements</h2>
            <ul>{(job.requirements || []).map((item) => <li key={item}>{item}</li>)}</ul>
            <h2>Responsibilities</h2>
            <ul>{(job.responsibilities || []).map((item) => <li key={item}>{item}</li>)}</ul>
            <h2>Skills</h2>
            <div className="skill-cloud">{(job.skills || []).map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>
          </article>
          <aside className="details-aside">
            <div className="apply-panel">
              <div className="job-company">Compensation</div>
              <div className="salary">{job.salaryLabel}</div>
              {message ? <p className="muted">{message}</p> : null}
              <form onSubmit={apply}>
                <textarea className="textarea" placeholder="Cover letter" value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} />
                <button className="btn btn-primary btn-block" type="submit" style={{ marginTop: "0.7rem" }}>Apply Now</button>
              </form>
              <button className="btn btn-ghost btn-block" type="button" style={{ marginTop: "0.55rem" }} onClick={save}>Save Job</button>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
