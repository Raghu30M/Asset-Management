const express = require("express");

const router = express.Router();

const assetController = require("../controllers/assetController");

// index
router.get("/", assetController.index);

// Auto Generate Code
router.get("/generate-code", assetController.generateAssetCode);

// List
router.get("/list", assetController.getAssets);

// Create
router.post("/store", assetController.store);

// Edit
router.get("/edit/:id", assetController.edit);

// Update
router.post("/update/:id", assetController.update);

// Delete
router.delete("/delete/:id", assetController.delete);

module.exports = router;