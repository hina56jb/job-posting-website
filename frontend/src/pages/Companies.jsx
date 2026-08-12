import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api.js";

export default function Companies() {
  const [companies, setCompanies] = useState([]);
  useEffect(() => {
    api("/api/companies").then((data) => setCompanies(data.companies || [])).catch(() => {});
  }, []);

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <h1>Companies</h1>
          <p>Hiring teams currently listing roles on HireAI.</p>
        </div>
      </section>
      <div className="container" style={{ padding: "2rem 0 4rem" }}>
        <div className="featured-wrap">
          {companies.map((company) => (
            <article className="job-row" key={company._id}>
              <div>
                <div className="job-company">{company.location}</div>
                <h3>{company.name}</h3>
                <p className="muted">{company.industry}</p>
              </div>
              <Link className="btn btn-ghost" to={`/jobs?company=${encodeURIComponent(company.name)}`}>View jobs</Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
