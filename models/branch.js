const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Branch = sequelize.define(
    "Branch",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },

        name: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
    },
    {
        tableName: "branches",
        timestamps: true,
        underscored: true,
    }
);

module.exports = Branch;
