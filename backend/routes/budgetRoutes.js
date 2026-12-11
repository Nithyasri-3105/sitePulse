const express = require("express");
const router = express.Router();

const { getClientBudget } = require("../controller/budgetController");
const authmiddleware = require("../middleware/authmiddleware");

router.get("/getclientbudget", authmiddleware, getClientBudget);

module.exports = router;