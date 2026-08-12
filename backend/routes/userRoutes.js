const express = require("express");
const {
  updateProfile,
  uploadResume,
  uploadAvatar,
  savedJobs,
  addAlert,
  toggleAlert,
  dashboardStats,
} = require("../controllers/userController");
const { requireAuth } = require("../middleware/auth");
const { upload } = require("../middleware/upload");

const router = express.Router();
router.use(requireAuth);
router.get("/profile", (req, res) => res.json({ user: req.user }));
router.put("/profile", updateProfile);
router.post("/resume", upload.single("resume"), uploadResume);
router.post("/avatar", upload.single("avatar"), uploadAvatar);
router.get("/saved-jobs", savedJobs);
router.get("/stats", dashboardStats);
router.post("/alerts", addAlert);
router.put("/alerts/:id", toggleAlert);
module.exports = router;
