import { useOutletContext } from "react-router-dom";
import { api } from "../../lib/api.js";
import { useAuth } from "../../context/AuthContext.jsx";

export default function Resume() {
  const { profile, showToast } = useOutletContext();
  const { refresh } = useAuth();

  async function onUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const body = new FormData();
    body.append("resume", file);
    await api("/api/users/resume", { method: "POST", body });
    await refresh();
    showToast("Resume uploaded.");
  }

  return (
    <>
      <section className="dash-card">
        <h3>Current resume</h3>
        <p>{profile?.resume || "No resume uploaded"}</p>
      </section>
      <section className="dash-card">
        <label className="upload-box">
          <input type="file" accept=".pdf,.doc,.docx" hidden onChange={onUpload} />
          <strong>Upload CV</strong>
          <p className="muted">PDF, DOC, or DOCX</p>
        </label>
      </section>
    </>
  );
}
