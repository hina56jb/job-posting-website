const express = require("express");
const {
  apply,
  myApplications,
  jobApplications,
  employerApplications,
  updateStatus,
} = require("../controllers/applicationController");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();
router.post("/", requireAuth, requireRole("job_seeker"), apply);
router.get("/my", requireAuth, requireRole("job_seeker"), myApplications);
router.get("/employer", requireAuth, requireRole("employer", "admin"), employerApplications);
router.get("/job/:jobId", requireAuth, requireRole("employer", "admin"), jobApplications);
router.put("/:id/status", requireAuth, requireRole("employer", "admin"), updateStatus);
module.exports = router;
