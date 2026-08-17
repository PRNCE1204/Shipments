const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("database connection successfully...")
    } catch (error) {
        console.log(error.message);
        console.log("database connection fails");
    }
}

module.exports = connectDB;