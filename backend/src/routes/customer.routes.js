const express = require("express");
const { search, create } = require("../controllers/customer.controller");
const { requireAuth } = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/search", requireAuth, search);
router.post("/", requireAuth, create);

module.exports = router;
