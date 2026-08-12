import { Navigate, Route, Routes } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout.jsx";
import RoleLayout from "./layouts/RoleLayout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Home from "./pages/Home.jsx";
import Jobs from "./pages/Jobs.jsx";
import JobDetails from "./pages/JobDetails.jsx";
import Companies from "./pages/Companies.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import SeekerHome from "./pages/dashboard/SeekerHome.jsx";
import Profile from "./pages/dashboard/Profile.jsx";
import Resume from "./pages/dashboard/Resume.jsx";
import SavedJobs from "./pages/dashboard/SavedJobs.jsx";
import Applications from "./pages/dashboard/Applications.jsx";
import JobAlerts from "./pages/dashboard/JobAlerts.jsx";
import Messages from "./pages/dashboard/Messages.jsx";
import Notifications from "./pages/dashboard/Notifications.jsx";
import Settings from "./pages/dashboard/Settings.jsx";
import EmployerHome from "./pages/employer/EmployerHome.jsx";
import CompanyProfile from "./pages/employer/CompanyProfile.jsx";
import PostJob from "./pages/employer/PostJob.jsx";
import EmployerJobs from "./pages/employer/EmployerJobs.jsx";
import Applicants from "./pages/employer/Applicants.jsx";
import Interviews from "./pages/employer/Interviews.jsx";
import AdminHome from "./pages/admin/AdminHome.jsx";
import AdminUsers from "./pages/admin/AdminUsers.jsx";
import AdminJobs from "./pages/admin/AdminJobs.jsx";
import AdminApplications from "./pages/admin/AdminApplications.jsx";
import AdminSimple from "./pages/admin/AdminSimple.jsx";

function dash(roles, variant, children) {
  return (
    <Route
      element={
        <ProtectedRoute roles={roles}>
          <RoleLayout variant={variant} />
        </ProtectedRoute>
      }
    >
      {children}
    </Route>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {dash(["job_seeker"], "seeker", (
        <>
          <Route path="/dashboard" element={<SeekerHome />} />
          <Route path="/dashboard/profile" element={<Profile />} />
          <Route path="/dashboard/resume" element={<Resume />} />
          <Route path="/dashboard/saved-jobs" element={<SavedJobs />} />
          <Route path="/dashboard/applications" element={<Applications />} />
          <Route path="/dashboard/job-alerts" element={<JobAlerts />} />
          <Route path="/dashboard/messages" element={<Messages />} />
          <Route path="/dashboard/notifications" element={<Notifications />} />
          <Route path="/dashboard/settings" element={<Settings />} />
        </>
      ))}

      {dash(["employer"], "employer", (
        <>
          <Route path="/employer" element={<EmployerHome />} />
          <Route path="/employer/company" element={<CompanyProfile />} />
          <Route path="/employer/jobs/new" element={<PostJob />} />
          <Route path="/employer/jobs" element={<EmployerJobs />} />
          <Route path="/employer/applicants" element={<Applicants />} />
          <Route path="/employer/interviews" element={<Interviews />} />
          <Route path="/employer/messages" element={<Messages />} />
          <Route path="/employer/settings" element={<Settings />} />
        </>
      ))}

      {dash(["admin"], "admin", (
        <>
          <Route path="/admin" element={<AdminHome />} />
          <Route path="/admin/users" element={<AdminUsers role="job_seeker" />} />
          <Route path="/admin/employers" element={<AdminUsers role="employer" />} />
          <Route path="/admin/jobs" element={<AdminJobs />} />
          <Route path="/admin/applications" element={<AdminApplications />} />
          <Route path="/admin/categories" element={<AdminSimple title="Categories" items={["IT & Software", "Data Science", "Design", "Mobile Development", "Marketing", "Finance", "Healthcare", "Education"]} />} />
          <Route path="/admin/reports" element={<AdminJobs reported />} />
          <Route path="/admin/settings" element={<AdminSimple title="Settings" items={["Platform name: HireAI", "Demo mode with seeded accounts"]} />} />
        </>
      ))}

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
