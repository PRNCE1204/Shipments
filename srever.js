const express = require("express");
const connectDB = require("./config/db");
const shipRoute = require("./routes/shipRoute");
const shipstatusRoute = require("./routes/shipstatusRoute");


const app = express();
app.use(express.json());

//connection of database
connectDB();
//register ship
app.use("/api", shipRoute);
//shipstatus
app.use("/api", shipstatusRoute);

//check srever running or not
app.get("/", (req, res) => {
    res.send("server run successfully...");
});

const PORT = process.env.PORT || 30000;
app.listen(PORT, () => {
    console.log(`server is running on the http://localhost:${PORT}`);
});