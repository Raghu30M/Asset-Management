const router = require("express").Router();

const authController = require("../controllers/authController");

// Index
router.get("/", authController.loginPage);

// Login
router.post("/login", authController.login);

module.exports = router;
