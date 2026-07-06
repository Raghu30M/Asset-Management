const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const AssetCategory = sequelize.define(
    "AssetCategory",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },

        category_name: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
    },
    {
        tableName: "asset_categories",
        timestamps: true,
        underscored: true,
    }
);

module.exports = AssetCategory;
