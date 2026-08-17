const mongoose = require("mongoose");

const shipSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },
    vessel_number: {
        type: String,
        required: true,
        unique: true
    },
    capacity: {
        type: Number,
        required: true,
        min: 0
    }
});
const Ship = mongoose.model("Ship", shipSchema);
module.exports = Ship;