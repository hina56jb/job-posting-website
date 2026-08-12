const express = require("express");
const {
  listJobs,
  getJob,
  createJob,
  updateJob,
  deleteJob,
  myJobs,
  toggleSave,
  reportJob,
} = require("../controllers/jobController");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();
router.get("/", listJobs);
router.get("/mine", requireAuth, requireRole("employer", "admin"), myJobs);
router.get("/:id", getJob);
router.post("/", requireAuth, requireRole("employer", "admin"), createJob);
router.put("/:id", requireAuth, requireRole("employer", "admin"), updateJob);
router.delete("/:id", requireAuth, requireRole("employer", "admin"), deleteJob);
router.post("/:id/save", requireAuth, requireRole("job_seeker"), toggleSave);
router.post("/:id/report", requireAuth, reportJob);
module.exports = router;
