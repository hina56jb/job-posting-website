import { Link } from "react-router-dom";

export default function About() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <h1>About HireAI</h1>
          <p>A mini Indeed / LinkedIn Jobs platform for seekers, employers, and admins.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="dash-card">
            <h3>What we are building</h3>
            <p className="muted">
              Job search, applications, dashboards, and later AI matching — starting with a React
              frontend and a Node.js API.
            </p>
            <div style={{ marginTop: "1.2rem" }}>
              <Link className="btn btn-primary" to="/register">
                Create free account
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
