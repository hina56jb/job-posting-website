import { Link } from "react-router-dom";

export default function JobRow({ job }) {
  const id = job.id || job._id;
  const company = job.company || job.companyName;
  const type = job.type || job.jobType;
  return (
    <article className="job-row">
      <div>
        <div className="job-company">{company}</div>
        <h3>
          <Link to={`/jobs/${id}`}>{job.title}</Link>
        </h3>
        <div className="job-meta">
          <span>{job.location}</span>
          <span>{type}</span>
          <span>{job.workMode}</span>
        </div>
        <div className="job-tags">
          <span className="tag">{job.category}</span>
          <span className="tag">{job.experience}</span>
        </div>
      </div>
      <div className="job-side">
        <div className="salary">{job.salaryLabel}</div>
        <Link className="btn btn-ghost" to={`/jobs/${id}`}>
          View Job
        </Link>
      </div>
    </article>
  );
}
