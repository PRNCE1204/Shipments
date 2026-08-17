const mongoose = require("mongoose");

const shipstatusSchema = new mongoose.Schema({

    vessel_id: {
        type: String,
        required: true
    },
    voyage_nuber: {
        type: String,
        required: true,
        unique: true
    },
    destination: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["PLANNED", "SAILING", "COMPLETED"],
        required: true
    },
    effective_route: {
        type: string,
        default: null
    }
});
const Shipstatus = mongoose.model("Shipstatus", shipstatusSchema);
module.exports = Shipstatus;