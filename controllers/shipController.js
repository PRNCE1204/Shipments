const Ship = require("../models/ship");

const RegisterShip = async (req, res) => {
    try {

        const { name, vessel_number, capacity } = req.body;

        if (!name || !vessel_number || !capacity) {
            return res.status(400).json({
                success: false,
                message: "name, vessel_number and capacity are required"
            });
        }

        if (capacity <= 0) {
            return res.status(400).json({
                success: false,
                message: "capacity must be a whole number greater than 0"
            });
        }
        //check existing vessel_number

        const checkvessel_number = await Ship.findOne({
            vessel_number: vessel_number
        });

        if (checkvessel_number) {
            return res.status(409).json({
                success: false,
                message: `A vessel with number ${vessel_number} already exists`
            });
        }

        //create data in database

        const shipreport = await Ship.create({
            name: name,
            vessel_number: vessel_number,
            capacity: capacity
        });
        //success status

        return res.status(201).json({
            name: name,
            vessel_number: vessel_number,
            capacity: capacity
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `internal server error${error.message}`
        });
    }
};

module.exports = { RegisterShip };
