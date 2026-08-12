import { useEffect, useState } from "react";
import { api } from "../../lib/api.js";

export default function AdminApplications() {
  const [apps, setApps] = useState([]);
  useEffect(() => {
    api("/api/admin/applications").then((data) => setApps(data.applications || [])).catch(() => {});
  }, []);

  return (
    <section className="dash-card">
      <h3>Applications</h3>
      {apps.map((item) => (
        <article className="item-row" key={item._id}>
          <div>
            <h4>{item.applicantId?.firstName} {item.applicantId?.lastName}</h4>
            <p>{item.jobId?.title} · {item.status}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
