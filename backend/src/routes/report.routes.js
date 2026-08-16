const express = require("express");
const { dailySales } = require("../controllers/report.controller");
const { requireAuth } = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/daily", requireAuth, dailySales);

module.exports = router;
