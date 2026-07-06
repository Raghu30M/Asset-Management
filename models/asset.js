const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Asset = sequelize.define(
    "Asset",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },

        asset_code: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },

        asset_name: {
            type: DataTypes.STRING,
            allowNull: false,
        },

        category_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },

        serial_number: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },

        purchase_date: {
            type: DataTypes.DATEONLY,
            allowNull: false,
        },

        purchase_price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
        },

        branch_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },

        employee_id: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },

        status: {
            type: DataTypes.ENUM("Stock", "Assigned", "Returned", "Scrap"),
            defaultValue: "Stock",
        },
    },
    {
        tableName: "assets",
        timestamps: true,
        underscored: true,
    }
);

module.exports = Asset;
