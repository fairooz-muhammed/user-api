const express = require("express");
const { getUsers } = require("../controllers/userController");
const validateQuery = require("../middleware/validateQuery");

const router = express.Router();

router.get("/", validateQuery, getUsers);

module.exports = router;
