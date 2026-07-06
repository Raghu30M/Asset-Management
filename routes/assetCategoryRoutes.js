const express = require("express");

const router = express.Router();

const assetCategoryController = require("../controllers/assetCategoryController");

// Index
router.get("/", assetCategoryController.index);

// List
router.get("/list", assetCategoryController.getCategories);

// Create
router.post("/store", assetCategoryController.store);

// Edit
router.get("/edit/:id", assetCategoryController.edit);

// Update
router.post("/update/:id", assetCategoryController.update);

// Delete
router.delete("/delete/:id", assetCategoryController.destroy);

module.exports = router;
