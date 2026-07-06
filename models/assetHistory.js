const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const AssetHistory = sequelize.define(
    "AssetHistory",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },

        asset_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },

        employee_id: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },

        status: {
            type: DataTypes.ENUM("Stock", "Assigned", "Returned", "Scrap"),
            allowNull: false,
        },

        remarks: {
            type: DataTypes.STRING,
            allowNull: false,
        },

        created_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
    },
    {
        tableName: "asset_history",

        timestamps: false,

        underscored: true,
    }
);

module.exports = AssetHistory;
