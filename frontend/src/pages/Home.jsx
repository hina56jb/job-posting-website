import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import JobRow from "../components/JobRow.jsx";
import { JOBS } from "../data/jobs.js";
import { api, normalizeJob } from "../lib/api.js";

const CATEGORIES = [
  { q: "software", icon: "IT", title: "IT & Software", text: "Engineering & product roles" },
  { q: "data", icon: "DS", title: "Data Science", text: "Analytics & ML careers" },
  { q: "design", icon: "UX", title: "Design", text: "UI, UX, and brand" },
  { q: "mobile", icon: "App", title: "Mobile Development", text: "iOS, Android, Flutter" },
  { q: "marketing", icon: "Mkt", title: "Marketing", text: "Growth & campaigns" },
  { q: "finance", icon: "Fin", title: "Finance", text: "Banking & analysis" },
  { q: "health", icon: "Med", title: "Healthcare", text: "Clinical & operations" },
  { q: "education", icon: "Edu", title: "Education", text: "Teaching & edtech" },
];

export default function Home() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [location, setLocation] = useState("");
  const [featured, setFeatured] = useState(JOBS.slice(0, 4));

  useEffect(() => {
    api("/api/jobs?featured=true")
      .then((data) => setFeatured((data.jobs || []).map(normalizeJob)))
      .catch(() => {});
  }, []);

  function search(event) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (location.trim()) params.set("location", location.trim());
    navigate(`/jobs?${params.toString()}`);
  }

  return (
    <main>
      <section className="hero">
        <div className="hero-visual" aria-hidden="true"></div>
        <div className="container hero-content">
          <div className="brand-mark">
            Hire<span>AI</span>
          </div>
          <h1>Find your next role with smarter matching.</h1>
          <p className="hero-lead">
            Search opportunities by skill, city, and experience — built for job seekers and
            employers across Pakistan.
          </p>
          <form className="hero-search" onSubmit={search}>
            <label className="field">
              <input
                type="search"
                name="q"
                placeholder="Job title or keyword"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </label>
            <label className="field">
              <input
                type="search"
                name="location"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </label>
            <button className="btn btn-primary hero-cta" type="submit">
              Search Jobs
            </button>
          </form>
        </div>
      </section>

      <section className="section" id="categories">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>Popular categories</h2>
              <p>Browse roles by the fields hiring most right now.</p>
            </div>
            <Link className="btn btn-ghost" to="/jobs">
              View all jobs
            </Link>
          </div>
          <div className="category-grid">
            {CATEGORIES.map((item) => (
              <Link className="category-item" key={item.q} to={`/jobs?q=${item.q}`}>
                <div className="category-icon">{item.icon}</div>
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted" id="featured">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>Featured jobs</h2>
              <p>Fresh openings from companies hiring this week.</p>
            </div>
            <Link className="btn btn-ghost" to="/jobs">
              Explore more
            </Link>
          </div>
          <div className="featured-wrap">
            {featured.map((job) => (
              <JobRow key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>Built for seekers and employers</h2>
              <p>
                HireAI starts as a clean job board, then grows into dashboards, applications, and
                AI matching — stage by stage.
              </p>
            </div>
            <Link className="btn btn-secondary" to="/register">
              Create free account
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
