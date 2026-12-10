const express = require("express");
const router = express.Router();

const {
    createPurchase,
    getMyPurchases
} = require("../controller/purchaseController");

const authmiddleware = require("../middleware/authmiddleware");

router.post("/createpurchase", authmiddleware, createPurchase);
router.get("/getmypurchases", authmiddleware, getMyPurchases);

module.exports = router;