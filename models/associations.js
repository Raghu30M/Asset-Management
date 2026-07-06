const Employee = require("./employee");
const Branch = require("./branch");
const Asset = require("./asset");
const AssetCategory = require("./assetCategory");
const AssetHistory = require("./assetHistory");

// Employee
Employee.belongsTo(Branch, {
    foreignKey: "branch_id",
});

Branch.hasMany(Employee, {
    foreignKey: "branch_id",
});

// Assest
Asset.belongsTo(AssetCategory, {
    foreignKey: "category_id",
});

AssetCategory.hasMany(Asset, {
    foreignKey: "category_id",
});

Asset.belongsTo(Branch, {
    foreignKey: "branch_id",
});

Branch.hasMany(Asset, {
    foreignKey: "branch_id",
});

Asset.belongsTo(Employee, {
    foreignKey: "employee_id",
});

Employee.hasMany(Asset, {
    foreignKey: "employee_id",
});

// Asset History
Asset.hasMany(AssetHistory, {
    foreignKey: "asset_id",
});

AssetHistory.belongsTo(Asset, {
    foreignKey: "asset_id",
});

Employee.hasMany(AssetHistory, {
    foreignKey: "employee_id",
});

AssetHistory.belongsTo(Employee, {
    foreignKey: "employee_id",
});
