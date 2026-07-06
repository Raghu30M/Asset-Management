const router = require("express").Router();

const authRoutes = require("./authRoutes");
const employeeRoutes = require("./employeeRoutes");
const assetCategoryRoutes = require("./assetCategoryRoutes");
const assetRoutes = require("./assetRoutes");
const assetHistoryRoutes = require("./assetHistoryRoutes"); 
const stockViewRoutes = require("./stockViewRoutes");


router.use("/", authRoutes);
router.use("/employees", employeeRoutes);
router.use("/asset-categories", assetCategoryRoutes);
router.use("/assets", assetRoutes);
router.use("/asset-history", assetHistoryRoutes);
router.use("/stock-view", stockViewRoutes);

module.exports = router;
