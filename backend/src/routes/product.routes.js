const express = require("express");
const { search, getByBarcode, create } = require("../controllers/product.controller");
const { requireAuth } = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/search", requireAuth, search);
router.get("/barcode/:barcode", requireAuth, getByBarcode);
router.post("/", requireAuth, create);

module.exports = router;
