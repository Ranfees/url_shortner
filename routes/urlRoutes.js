const express = require("express");
const router = express.Router();

const { getHome , shortenUrl ,redirectUrl } = require("../controllers/urlController");

router.get("/", getHome);
router.post("/shorten", shortenUrl);
router.get("/:shortCode", redirectUrl);

module.exports = router;
