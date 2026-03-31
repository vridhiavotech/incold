const express = require("express");
const router = express.Router();
const { createMembership } = require("../controllers/membershipController");

router.post("/", createMembership);

module.exports = router;
