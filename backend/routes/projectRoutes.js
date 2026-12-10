
const express = require("express");
const router = express.Router();

const { createProject, getMyProjects,updateProject,getClientProjects } = require("../controller/projectController");

const authmiddleware = require("../middleware/authmiddleware");

// Create Project
router.post("/createproject", authmiddleware, createProject);

// Get My Projects
router.get("/myprojects", authmiddleware, getMyProjects);
router.put("/updateproject", authmiddleware, updateProject);
router.get("/clientprojects", authmiddleware, getClientProjects);
module.exports = router;
