const express = require("express");
const { getApplications } = require("../controllers/applicationController");
const authMiddleware = require("../middleware/auth");
const router = express.Router();

router.get("/", authMiddleware, getApplications);

module.exports = router;
