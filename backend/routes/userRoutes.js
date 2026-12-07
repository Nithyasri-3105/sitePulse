const express = require("express")
const router = express.Router();


const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const {getClients,getclientbyId, updateclientprofile} = require("../controller/userController")

router.get("/getClients",
    authmiddleware,
    authorizedrole("Engineer"),
    getClients);

router.get("/getclientbyid",
    authmiddleware,
    getclientbyId
)

router.patch("/updateclient",
    authmiddleware,
    authorizedrole("Engineer"),
        updateclientprofile
    
)

module.exports = router;