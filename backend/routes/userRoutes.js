const express = require("express")
const router = express.Router();


const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const {getClients,getclientbyId} = require("../controller/userController")

router.get("/getClients",
    authmiddleware,
    authorizedrole("Engineer"),
    getClients);

router.get("/getclientbyid",
    authmiddleware,
    getclientbyId
)

module.exports = router;