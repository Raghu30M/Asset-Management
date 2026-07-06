require("dotenv").config();

const express = require("express");
const path = require("path");

require("./models/associations");

const app = express();
const port = process.env.port || 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static files
app.use(express.static(path.join(__dirname, "public")));

// View engine
app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

// Routes
const routes = require("./routes");
app.use("/", routes);

// Handle 404
app.use((req, res) => {
    return res.redirect("/");
});

// listen Port
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
