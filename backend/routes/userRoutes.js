const express = require("express")
const router = express.Router();

const {registerUser} = require("../controller/userController")

router.post("/register",registerUser);
//router.post("/register",loginUser);


module.exports = router;