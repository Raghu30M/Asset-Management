const { Op } = require("sequelize");

const AssetHistory = require("../models/assetHistory");
const Asset = require("../models/asset");
const Employee = require("../models/employee");
const AssetCategory = require("../models/assetCategory");

const response = require("../utils/response");

// Asset and Employee List
exports.getPageData = async () => {
    try {
        const assets = await Asset.findAll({
            attributes: ["id", "asset_code"],
            order: [["asset_code", "ASC"]],
        });

        const employees = await Employee.findAll({
            attributes: ["id", "name"],
            where: {
                status: true,
            },
            order: [["name", "ASC"]],
        });

        return response.success(
            200,
            {
                assets,
                employees,
            },
            "Success"
        );
    } catch (error) {
        return response.error(
            500,
            error.message
        );
    }
};

// List
exports.getHistory = async (query) => {
    try {
        const draw = Number(query.draw) || 1;
        const start = Number(query.start) || 0;
        const length = Number(query.length) || 10;
        const search = query.search ? query.search.trim() : "";

        const where = {};
        const assetWhere = {};

        if (query.asset) {
            where.asset_id = query.asset;
        }

        if (query.employee) {
            where.employee_id = query.employee;
        }

        if (query.status) {
            where.status = query.status;
        }

        if (search) {
            assetWhere[Op.or] = [
                {
                    asset_code: {
                        [Op.iLike]: `%${search}%`,
                    },
                },

                {
                    asset_name: {
                        [Op.iLike]: `%${search}%`,
                    },
                },
            ];
        }

        const totalRecords = await AssetHistory.count();

        const history = await AssetHistory.findAndCountAll({
            where,
            include: [
                {
                    model: Asset,
                    attributes: [
                        "id",
                        "asset_code",
                        "asset_name",
                        "serial_number",
                    ],

                    include: [
                        {
                            model: AssetCategory,

                            attributes: ["category_name"],
                        },
                    ],

                    where: Object.keys(assetWhere).length
                        ? assetWhere
                        : undefined,
                },

                {
                    model: Employee,
                    attributes: ["id", "name"],
                    required: false,
                    where: search
                        ? {
                              name: {
                                  [Op.iLike]: `%${search}%`,
                              },
                          }
                        : undefined,
                },
            ],

            order: [["created_at", "DESC"]],
            offset: start,
            limit: length,
        });

        return response.success(
            200,
            {
                draw,
                recordsTotal: totalRecords,
                recordsFiltered: history.count,
                data: history.rows,
            },
            "History fetched successfully."
        );
    } catch (error) {
        return response.error(
            500,
            error.message
        );
    }
};