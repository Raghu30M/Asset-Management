const express = require("express");

const router = express.Router();

const assetHistoryController = require("../controllers/assetHistoryController");

// Index
router.get("/", assetHistoryController.index);

// List
router.get("/list", assetHistoryController.getHistory);

module.exports = router;