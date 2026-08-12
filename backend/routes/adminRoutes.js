const express = require("express");
const {
  stats,
  listUsers,
  toggleUser,
  listJobs,
  moderateJob,
  deleteJob,
  listApplications,
  approveEmployer,
} = require("../controllers/adminController");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth, requireRole("admin"));
router.get("/stats", stats);
router.get("/users", listUsers);
router.put("/users/:id/toggle", toggleUser);
router.put("/users/:id/approve", approveEmployer);
router.get("/jobs", listJobs);
router.put("/jobs/:id", moderateJob);
router.delete("/jobs/:id", deleteJob);
router.get("/applications", listApplications);
module.exports = router;
