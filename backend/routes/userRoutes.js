const express = require("express")
const router = express.Router();

const {registerUser,loginUser,getClients} = require("../controller/userController")

router.post("/register",registerUser);
router.post("/login",loginUser);
router.get("/getClients",getClients);



module.exports = router;