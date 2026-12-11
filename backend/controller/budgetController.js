const Project = require("../models/project");
const Purchase = require("../models/purchase");
const User = require("../models/user");

// Get Client Budget
const getClientBudget = async (req, res) => {
    try {
        const client = await User.findById(req.user.id);

        if (!client) {
            return res.status(404).json({
                success: false,
                message: "Client not found"
            });
        }

        const projects = await Project.find({
            clientEmail: client.email
        });

        const budgetDetails = [];

        for (const project of projects) {

            const purchases = await Purchase.find({
                projectId: project._id
            });

            let totalExpenses = 0;

            purchases.forEach((purchase) => {
                totalExpenses += purchase.totalCost;
            });

            budgetDetails.push({
                projectName: project.projectName,
                estimatedBudget: project.budget,
                totalExpenses: totalExpenses,
                remainingBudget: project.budget - totalExpenses
            });
        }

        res.status(200).json({
            success: true,
            data: budgetDetails
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { getClientBudget };