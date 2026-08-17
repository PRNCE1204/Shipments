const express = require("express");
const router = express.Router();

const { getshipstatus } = require("../controllers/shipstatusController");

router.post("/registership", getshipstatus);

module.exports = router;