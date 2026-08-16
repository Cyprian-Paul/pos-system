const express = require("express");
const { checkout, cancel } = require("../controllers/sale.controller");
const { requireAuth } = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/checkout", requireAuth, checkout);
router.post("/:id/cancel", requireAuth, cancel);

module.exports = router;
