
const express = require("express");
const router = express.Router();

const {
    createComplaint,
    getComplaints,
    updateComplaint,
    getClientComplaints,getEngineers
} = require("../controller/complaintController");

const authmiddleware = require("../middleware/authmiddleware");

router.post("/createcomplaint", authmiddleware, createComplaint);

router.get("/getcomplaints", authmiddleware, getComplaints);

router.put("/updatecomplaint", authmiddleware, updateComplaint);

router.get("/getclientcomplaints", authmiddleware, getClientComplaints);
router.get("/getengineers", authmiddleware, getEngineers);
module.exports = router;
