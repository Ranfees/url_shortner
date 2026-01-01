const express = require("express");

require("dotenv").config();

const connectDB = require("./config/db");

const urlRoutes = require("./routes/urlRoutes");

const app = express();

connectDB();

app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");

app.use("/", urlRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
