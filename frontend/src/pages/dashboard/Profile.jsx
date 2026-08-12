import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { api } from "../../lib/api.js";
import { fullName, initials } from "../../data/user.js";

function EducationFields({ item, onChange }) {
  return (
    <div className="list-item">
      <input className="input" placeholder="School" value={item.school || ""} onChange={(e) => onChange({ ...item, school: e.target.value })} />
      <input className="input" placeholder="Degree" value={item.degree || ""} onChange={(e) => onChange({ ...item, degree: e.target.value })} />
      <input className="input" placeholder="Field" value={item.field || ""} onChange={(e) => onChange({ ...item, field: e.target.value })} />
      <input className="input" type="number" placeholder="Start year" value={item.startYear || ""} onChange={(e) => onChange({ ...item, startYear: e.target.value })} />
      <input className="input" type="number" placeholder="End year" value={item.endYear || ""} onChange={(e) => onChange({ ...item, endYear: e.target.value })} />
    </div>
  );
}

export default function Profile() {
  const { profile, showToast } = useOutletContext();
  const { updateUser, refresh } = useAuth();
  const [form, setForm] = useState(profile || {});

  function setField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    const next = await updateUser({
      ...form,
      skills: String(form.skills || "").split(",").map((s) => s.trim()).filter(Boolean),
      languages: String(form.languages || "").split(",").map((s) => s.trim()).filter(Boolean),
      education: (form.education || []).filter((item) => item.school || item.degree),
      experience: (form.experience || []).filter((item) => item.title || item.company),
      certifications: (form.certifications || []).filter((item) => item.name),
    });
    setForm(next);
    showToast("Profile saved.");
  }

  async function onImage(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const body = new FormData();
    body.append("avatar", file);
    await api("/api/users/avatar", { method: "POST", body });
    const next = await refresh();
    setForm(next);
    showToast("Profile image updated.");
  }

  return (
    <form className="form-stack" onSubmit={onSubmit}>
      <section className="dash-card">
        <div className="profile-hero">
          <label className="avatar is-lg profile-photo">
            {form.profileImage ? <img src={form.profileImage} alt="" /> : <span>{initials(form)}</span>}
            <input type="file" accept="image/*" hidden onChange={onImage} />
          </label>
          <div>
            <h2>{fullName(form)}</h2>
            <p className="muted">
              {form.city}, {form.country} · {String(form.role || "").replace("_", " ")}
            </p>
            <div className="skill-cloud" style={{ marginTop: "0.7rem" }}>
              <span className="status status-selected">{form.isVerified ? "Verified" : "Unverified"}</span>
              <span className="status status-shortlist">{form.isActive ? "Active" : "Inactive"}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="dash-card">
        <h3>Personal</h3>
        <div className="form-grid">
          <div className="form-field">
            <label>First name</label>
            <input className="input" required value={form.firstName} onChange={(e) => setField("firstName", e.target.value)} />
          </div>
          <div className="form-field">
            <label>Last name</label>
            <input className="input" required value={form.lastName} onChange={(e) => setField("lastName", e.target.value)} />
          </div>
          <div className="form-field">
            <label>Email</label>
            <input className="input" type="email" required value={form.email} onChange={(e) => setField("email", e.target.value)} />
          </div>
          <div className="form-field">
            <label>Phone</label>
            <input className="input" value={form.phone} onChange={(e) => setField("phone", e.target.value)} />
          </div>
          <div className="form-field">
            <label>Date of birth</label>
            <input className="input" type="date" value={String(form.dateOfBirth || "").slice(0, 10)} onChange={(e) => setField("dateOfBirth", e.target.value)} />
          </div>
          <div className="form-field">
            <label>Gender</label>
            <select className="select" value={form.gender || ""} onChange={(e) => setField("gender", e.target.value)}>
              <option value="">Select</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="other">Other</option>
              <option value="prefer_not_to_say">Prefer not to say</option>
            </select>
          </div>
        </div>
      </section>

      <section className="dash-card">
        <h3>Location</h3>
        <div className="form-grid">
          <div className="form-field">
            <label>City</label>
            <input className="input" value={form.city} onChange={(e) => setField("city", e.target.value)} />
          </div>
          <div className="form-field">
            <label>Country</label>
            <input className="input" value={form.country} onChange={(e) => setField("country", e.target.value)} />
          </div>
          <div className="form-field full">
            <label>Address</label>
            <input className="input" value={form.address} onChange={(e) => setField("address", e.target.value)} />
          </div>
          <div className="form-field full">
            <label>Bio</label>
            <textarea className="textarea" value={form.bio} onChange={(e) => setField("bio", e.target.value)} />
          </div>
        </div>
      </section>

      <section className="dash-card">
        <h3>Skills & languages</h3>
        <div className="form-grid">
          <div className="form-field full">
            <label>Skills</label>
            <input className="input" value={Array.isArray(form.skills) ? form.skills.join(", ") : form.skills} onChange={(e) => setField("skills", e.target.value)} />
          </div>
          <div className="form-field full">
            <label>Languages</label>
            <input className="input" value={Array.isArray(form.languages) ? form.languages.join(", ") : form.languages} onChange={(e) => setField("languages", e.target.value)} />
          </div>
        </div>
      </section>

      <section className="dash-card">
        <div className="card-head">
          <h3>Education</h3>
          <button className="btn btn-ghost" type="button" onClick={() => setField("education", [...(form.education || []), {}])}>
            Add
          </button>
        </div>
        <div className="stack-list">
          {(form.education?.length ? form.education : [{}]).map((item, index) => (
            <EducationFields
              key={index}
              item={item}
              onChange={(next) => {
                const list = [...form.education];
                list[index] = next;
                setField("education", list);
              }}
            />
          ))}
        </div>
      </section>

      <section className="dash-card">
        <div className="card-head">
          <h3>Experience</h3>
          <button className="btn btn-ghost" type="button" onClick={() => setField("experience", [...(form.experience || []), {}])}>
            Add
          </button>
        </div>
        <div className="stack-list">
          {(form.experience?.length ? form.experience : [{}]).map((item, index) => (
            <div className="list-item" key={index}>
              <input className="input" placeholder="Title" value={item.title || ""} onChange={(e) => {
                const list = [...form.experience];
                list[index] = { ...item, title: e.target.value };
                setField("experience", list);
              }} />
              <input className="input" placeholder="Company" value={item.company || ""} onChange={(e) => {
                const list = [...form.experience];
                list[index] = { ...item, company: e.target.value };
                setField("experience", list);
              }} />
              <input className="input" placeholder="Start (YYYY-MM)" value={item.startDate || ""} onChange={(e) => {
                const list = [...form.experience];
                list[index] = { ...item, startDate: e.target.value };
                setField("experience", list);
              }} />
              <input className="input" placeholder="End (YYYY-MM)" value={item.endDate || ""} onChange={(e) => {
                const list = [...form.experience];
                list[index] = { ...item, endDate: e.target.value };
                setField("experience", list);
              }} />
              <input className="input full" placeholder="Description" value={item.description || ""} onChange={(e) => {
                const list = [...form.experience];
                list[index] = { ...item, description: e.target.value };
                setField("experience", list);
              }} />
            </div>
          ))}
        </div>
      </section>

      <section className="dash-card">
        <div className="card-head">
          <h3>Certifications</h3>
          <button className="btn btn-ghost" type="button" onClick={() => setField("certifications", [...(form.certifications || []), {}])}>
            Add
          </button>
        </div>
        <div className="stack-list">
          {(form.certifications?.length ? form.certifications : [{}]).map((item, index) => (
            <div className="list-item" key={index}>
              <input className="input" placeholder="Certificate" value={item.name || ""} onChange={(e) => {
                const list = [...form.certifications];
                list[index] = { ...item, name: e.target.value };
                setField("certifications", list);
              }} />
              <input className="input" placeholder="Issuer" value={item.issuer || ""} onChange={(e) => {
                const list = [...form.certifications];
                list[index] = { ...item, issuer: e.target.value };
                setField("certifications", list);
              }} />
              <input className="input" type="number" placeholder="Year" value={item.year || ""} onChange={(e) => {
                const list = [...form.certifications];
                list[index] = { ...item, year: e.target.value };
                setField("certifications", list);
              }} />
            </div>
          ))}
        </div>
      </section>

      <section className="dash-card">
        <h3>Social links</h3>
        <div className="form-grid">
          <div className="form-field">
            <label>LinkedIn</label>
            <input className="input" type="url" value={form.linkedinUrl} onChange={(e) => setField("linkedinUrl", e.target.value)} />
          </div>
          <div className="form-field">
            <label>GitHub</label>
            <input className="input" type="url" value={form.githubUrl} onChange={(e) => setField("githubUrl", e.target.value)} />
          </div>
          <div className="form-field full">
            <label>Portfolio</label>
            <input className="input" type="url" value={form.portfolioUrl} onChange={(e) => setField("portfolioUrl", e.target.value)} />
          </div>
        </div>
      </section>

      <button className="btn btn-primary" type="submit">
        Save profile
      </button>
    </form>
  );
}
