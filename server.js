// src/server.js (CommonJS)
const path = require("path");
const express = require("express");
const bodyParser = require("body-parser");
require("dotenv").config();

const webRoutes = require("./src/route/web");

const app = express();
const PORT = process.env.PORT || 3000;

// Parse body
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, "public")));

// View engine EJS
app.set("views", path.join(__dirname, "src/views"));
app.set("view engine", "ejs");

// // Routes
app.use("/", webRoutes);

// Start
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
