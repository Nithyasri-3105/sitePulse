const express = require("express")
const router = express.Router();


const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const {getClients,getclientbyId, updateclientprofile, uploadProfilePhoto, getProfilePhoto} = require("../controller/userController")
const upload=require("../middleware/uploadmiddleware")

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

router.post(
  "/upload-profile-photo",
  authmiddleware,
  upload.single("profilePhoto"),
  uploadProfilePhoto
);


router.get(
  "/get-profile-photo",
  authmiddleware,
  getProfilePhoto
);

module.exports = router;