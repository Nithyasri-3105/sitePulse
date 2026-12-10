
const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema({

    category: {
        type: String,
        required: true
    },

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    rating: {
        type: Number,
        required: true
    },

    clientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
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
    },

    status: {
        type: String,
        default: "Pending"
    },

    response: {
        type: String,
        default: ""
    },

    resolution: {
        type: String,
        default: ""
    }

});

const Complaint = mongoose.model("Complaint", complaintSchema);

module.exports = Complaint;
