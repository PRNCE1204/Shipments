const express = require("express");
const router = express.Router();

const { getshipstatus } = require("../controllers/shipController");

router.post("/registership", RegisterShip);

module.exports = router;