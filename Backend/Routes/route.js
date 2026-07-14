const express = require("express");
const router = express.Router();
const { getUsers } = require("../Controllers/controller");

router.get("/", getUsers);

module.exports = router;