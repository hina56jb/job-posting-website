export function formatPosted(daysAgo) {
  if (daysAgo <= 0) return "Posted today";
  if (daysAgo === 1) return "Posted 1 day ago";
  return `Posted ${daysAgo} days ago`;
}

export function filterJobs(jobs, filters) {
  return jobs.filter((job) => {
    if (filters.q) {
      const haystack = `${job.title} ${job.company} ${job.skills.join(" ")}`.toLowerCase();
      if (!haystack.includes(filters.q.toLowerCase())) return false;
    }
    if (filters.location && !job.location.toLowerCase().includes(filters.location.toLowerCase())) {
      return false;
    }
    if (filters.company && !job.company.toLowerCase().includes(filters.company.toLowerCase())) {
      return false;
    }
    if (filters.types?.length) {
      const typeMatch = filters.types.some((type) => type === job.type || type === job.workMode);
      if (!typeMatch) return false;
    }
    if (filters.experiences?.length && !filters.experiences.includes(job.experience)) {
      return false;
    }
    if (filters.salaryMin && job.salaryMax < Number(filters.salaryMin)) return false;
    if (filters.salaryMax && job.salaryMin > Number(filters.salaryMax)) return false;
    return true;
  });
}
