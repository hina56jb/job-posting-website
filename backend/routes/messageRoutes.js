const express = require("express");
const { inbox, send } = require("../controllers/messageController");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
router.use(requireAuth);
router.get("/", inbox);
router.post("/", send);
module.exports = router;
