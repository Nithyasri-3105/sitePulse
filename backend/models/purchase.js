const mongoose = require("mongoose");

const purchaseSchema = new mongoose.Schema({
    productName: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    unit: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    purchaseDate: {
        type: Date,
        required: true
    },
    totalCost: {
        type: Number,
        required: true
    },
    engineerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Project",
    required: true
}
});

const Purchase = mongoose.model("Purchase", purchaseSchema);

module.exports = Purchase;