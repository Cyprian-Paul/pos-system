const express = require("express");
const { openShift, closeShift } = require("../controllers/shift.controller");
const { requireAuth } = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/open", requireAuth, openShift);
router.post("/:id/close", requireAuth, closeShift);

module.exports = router;
