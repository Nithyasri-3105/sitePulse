
const Project = require("../models/project");

// Create Project
const createProject = async (req, res) => {
    try {
        const project = new Project({
            projectName: req.body.projectName,
            clientEmail: req.body.clientEmail,
            location: req.body.location,
            startDate: req.body.startDate,
            endDate: req.body.endDate,
            budget: req.body.budget,
            description: req.body.description,
            engineerId: req.user.id
        });

        await project.save();

        res.status(201).json({
            success: true,
            message: "Project created successfully",
            data: project
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get My Projects
const getMyProjects = async (req, res) => {
    try {
        const projects = await Project.find({
            engineerId: req.user.id
        });

        res.status(200).json({
            success: true,
            data: projects
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Project Progress
const updateProject = async (req, res) => {
    try {
        const project = await Project.findOne({
            _id: req.body.projectId,
            engineerId: req.user.id
        });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        project.progress = req.body.progress;
        project.status = req.body.status;
        project.endDate = req.body.endDate;

        await project.save();

        res.status(200).json({
            success: true,
            message: "Project updated successfully",
            data: project
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const User = require("../models/user");

const getClientProjects = async (req, res) => {
    try {
        const client = await User.findById(req.user.id);

        const projects = await Project.find({
            clientEmail: client.email
        });

        res.status(200).json({
            success: true,
            data: projects
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
module.exports = { createProject, getMyProjects,updateProject,getClientProjects };
