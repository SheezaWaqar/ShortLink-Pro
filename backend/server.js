require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

require("./config/db");

app.use(cors());
app.use(express.json());

const linkRoutes = require("./routes/linkRoutes");

app.use("/api", linkRoutes);

app.get("/", (req, res) => {
    res.send("ShortLink Pro Server Running...");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});