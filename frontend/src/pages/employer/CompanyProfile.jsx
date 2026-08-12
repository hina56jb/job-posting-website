import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { api } from "../../lib/api.js";

export default function CompanyProfile() {
  const { showToast } = useOutletContext();
  const [form, setForm] = useState({ name: "", industry: "", location: "", website: "", about: "" });

  useEffect(() => {
    api("/api/companies/mine").then((data) => setForm(data.company)).catch(() => {});
  }, []);

  async function save(event) {
    event.preventDefault();
    await api("/api/companies/mine", { method: "PUT", body: JSON.stringify(form) });
    showToast("Company profile saved.");
  }

  return (
    <section className="dash-card">
      <h3>Company Profile</h3>
      <form className="form-stack" onSubmit={save}>
        <input className="input" placeholder="Company name" value={form.name || ""} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="input" placeholder="Industry" value={form.industry || ""} onChange={(e) => setForm({ ...form, industry: e.target.value })} />
        <input className="input" placeholder="Location" value={form.location || ""} onChange={(e) => setForm({ ...form, location: e.target.value })} />
        <input className="input" placeholder="Website" value={form.website || ""} onChange={(e) => setForm({ ...form, website: e.target.value })} />
        <textarea className="textarea" placeholder="About" value={form.about || ""} onChange={(e) => setForm({ ...form, about: e.target.value })} />
        <button className="btn btn-primary" type="submit">Save company</button>
      </form>
    </section>
  );
}
