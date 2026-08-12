const express = require("express");
const { list, markAllRead } = require("../controllers/notificationController");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth);
router.get("/", list);
router.put("/read", markAllRead);
module.exports = router;
