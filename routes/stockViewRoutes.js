const express = require("express");

const router = express.Router();

const stockViewController = require("../controllers/stockViewController");

// Index
router.get("/", stockViewController.index);

// List
router.get("/list", stockViewController.getStockList);

module.exports = router;