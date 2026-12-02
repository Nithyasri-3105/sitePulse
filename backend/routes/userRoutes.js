const express = require("express")
const router = express.Router();

const {registerUser,loginUser,getClients} = require("../controller/userController")
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/register",registerUser);
router.post("/login",loginUser);
router.get("/getClients",
    authmiddleware,
    authorizedrole("Engineer"),
    getClients);



module.exports = router;