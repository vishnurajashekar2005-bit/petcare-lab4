const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const registrationRoutes = require("./routes/registrationRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/petcare")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

app.use("/registrations", registrationRoutes);

app.listen(3001, () => {
    console.log("Server running on http://localhost:3001");
});