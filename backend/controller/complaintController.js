
const Complaint = require("../models/complaint");
const Project = require("../models/project");
const User = require("../models/user");

// 1. Get All Engineers
const getEngineers = async (req, res) => {
    try {
        const engineers = await User.find({
            role: "Engineer"
        }).select("name email");

        res.status(200).json({
            success: true,
            data: engineers
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 2. Create Complaint
const createComplaint = async (req, res) => {
    try {
        // Get logged-in Client
        const client = await User.findById(req.user.id);

        if (!client || client.role !== "Client") {
            return res.status(403).json({
                success: false,
                message: "Only clients can submit complaints"
            });
        }

        // Get selected Engineer
        const engineer = await User.findOne({
            _id: req.body.engineerId,
            role: "Engineer"
        });

        if (!engineer) {
            return res.status(404).json({
                success: false,
                message: "Engineer not found"
            });
        }

        // Check Client project assigned to selected Engineer
        const project = await Project.findOne({
            clientEmail: client.email,
            engineerId: engineer._id
        });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "No project found for this engineer"
            });
        }

        // Save Complaint
        const complaint = new Complaint({
            category: req.body.category,
            title: req.body.title,
            description: req.body.description,
            rating: req.body.rating,
            clientId: client._id,
            engineerId: engineer._id,
            projectId: project._id
        });

        await complaint.save();

        res.status(201).json({
            success: true,
            message: "Complaint submitted successfully",
            data: complaint
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 3. Get Complaints for Engineer
const getComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find({
            engineerId: req.user.id
        }).populate("clientId projectId", "name email projectName");

        res.status(200).json({
            success: true,
            data: complaints
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 4. Update Complaint
const updateComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.findOne({
            _id: req.body.complaintId,
            engineerId: req.user.id
        });

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: "Complaint not found"
            });
        }

        complaint.response = req.body.response;
        complaint.status = req.body.status;
        complaint.resolution = req.body.resolution;

        await complaint.save();

        res.status(200).json({
            success: true,
            message: "Complaint updated successfully",
            data: complaint
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 5. Get Complaints for Client
const getClientComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find({
            clientId: req.user.id
        }).populate("engineerId", "name email");

        res.status(200).json({
            success: true,
            data: complaints
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    getEngineers,
    createComplaint,
    getComplaints,
    updateComplaint,
    getClientComplaints
};
