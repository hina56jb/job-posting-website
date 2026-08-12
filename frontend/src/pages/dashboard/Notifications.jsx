import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { api } from "../../lib/api.js";

export default function Notifications() {
  const { showToast } = useOutletContext();
  const [items, setItems] = useState([]);

  function load() {
    api("/api/notifications").then((data) => setItems(data.notifications || [])).catch(() => {});
  }

  useEffect(load, []);

  return (
    <section className="dash-card">
      <div className="card-head">
        <h3>Latest updates</h3>
        <button className="btn btn-ghost" type="button" onClick={async () => {
          await api("/api/notifications/read", { method: "PUT" });
          showToast("All notifications marked as read.");
          load();
        }}>Mark all read</button>
      </div>
      {items.map((item) => (
        <article className={`notice ${item.read ? "" : "unread"}`} key={item._id}>
          <div>
            <strong>{item.title}</strong>
            <p className="muted">{item.message}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
