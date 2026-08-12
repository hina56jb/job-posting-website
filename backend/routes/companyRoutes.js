const express = require("express");
const { listCompanies, getCompany, myCompany, updateCompany } = require("../controllers/companyController");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();
router.get("/", listCompanies);
router.get("/mine", requireAuth, requireRole("employer", "admin"), myCompany);
router.put("/mine", requireAuth, requireRole("employer", "admin"), updateCompany);
router.get("/:id", getCompany);
module.exports = router;
