const Purchase = require("../models/purchase");
const Project = require("../models/project");

// Save Purchase
const createPurchase = async (req, res) => {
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

        const purchase = new Purchase({
            productName: req.body.productName,
            category: req.body.category,
            quantity: req.body.quantity,
            unit: req.body.unit,
            price: req.body.price,
            purchaseDate: req.body.purchaseDate,
            totalCost: req.body.totalCost,
            engineerId: req.user.id,
            projectId: req.body.projectId
        });

        await purchase.save();

        res.status(201).json({
            success: true,
            message: "Purchase saved successfully",
            data: purchase
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Engineer Purchases
const getMyPurchases = async (req, res) => {
    try {
        const purchases = await Purchase.find({
            engineerId: req.user.id
        });

        res.status(200).json({
            success: true,
            data: purchases
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createPurchase,
    getMyPurchases
};