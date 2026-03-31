const express = require("express");
const cors = require("cors");
require("dotenv").config();

const contactRoutes = require("./routes/contactRoutes");
const membershipRoutes = require("./routes/membershipRoutes");

const app = express();


app.use(cors());
app.use(express.json());


app.use("/api/contact", contactRoutes);
app.use("/api/membership", membershipRoutes);


app.get("/", (req, res) => {
  res.send("API is running...");
});

module.exports = app;
