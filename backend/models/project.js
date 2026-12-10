
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
    projectName: {
        type: String,
        required: true
    },
    clientEmail: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    startDate: {
        type: Date,
        required: true
    },
    endDate: {
        type: Date,
        required: true
    },
    budget: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    engineerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    progress: {
    type: Number,
    default: 0
},
status: {
    type: String,
    default: "Not Started"
}
});

const Project = mongoose.model("Project", projectSchema);

module.exports = Project;
