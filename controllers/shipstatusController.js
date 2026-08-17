const Shipstatus = require("./models/Shipstatus");

const getshipstatus = async (req, res) => {
    try {

        const { vessel_id, voyage_number, destination } = req.body;

        if (!vessel_id || !voyage_number || !destination) {
            return res.status(400).json({
                success: false,
                message: "vessel_id, voyage_number and destination are required"
            });
        }

        const checkvessel_id = await Shipstatus.Findone({
            vessel_id: vessel_id
        });

        if (!checkvessel_id) {
            return res.status(404).json({
                success: false,
                message: `No vessel found with id ${vessel_id}`
            });
        }

        const checkvoyage_number = await Shipstatus.Findone({
            voyage_number: voyage_number
        });
        if (checkvoyage_number) {
            return res.status(409).json({
                success: false,
                message: `A voyage with number ${voyage_number} already exists`
            });
        }

        let status;

        if (!checkvoyage_number) {
            status = "PLANNED"
        }
        //strore data in databse...

        const voyagereport = await Shipstatus.create({
            vessel_id: vessel_id,
            voyage_number: voyage_number,
            destination: destination,
            status: status
        });

        //success response...
        return res.status(201).json({
            vessel_id: vessel_id,
            voyage_number: voyage_number,
            destination: destination,
            status: status,
            effective_route: effective_route
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `internal srever error${error.message}`
        });
    }
};

module.exports = { getshipstatus };