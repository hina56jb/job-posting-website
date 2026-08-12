import { useEffect, useState } from "react";
import { api } from "../../lib/api.js";

export default function Applications() {
  const [apps, setApps] = useState([]);
  useEffect(() => {
    api("/api/applications/my").then((data) => setApps(data.applications || [])).catch(() => {});
  }, []);

  return (
    <section className="dash-card">
      <div className="card-head">
        <h3>Your applications</h3>
        <p className="muted">{apps.length} total</p>
      </div>
      {apps.map((item) => (
        <article className="item-row" key={item._id}>
          <div>
            <h4>{item.jobId?.title}</h4>
            <p>{item.jobId?.companyName} · {item.status.replace("_", " ")}</p>
          </div>
          <span className="status">{item.status.replace("_", " ")}</span>
        </article>
      ))}
    </section>
  );
}
