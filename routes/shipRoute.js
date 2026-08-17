const express = require("express");
const router = express.Router();

const { RegisterShip } = require("../controllers/shipController");

router.post("/registership", RegisterShip);

module.exports = router;