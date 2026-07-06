const { Op } = require("sequelize");

const Asset = require("../models/asset");
const AssetCategory = require("../models/assetCategory");
const Branch = require("../models/branch");

const response = require("../utils/response");


// Category and Branch List
exports.getPageData = async () => {
    try {
        const categories = await AssetCategory.findAll({
            order: [["category_name", "ASC"]],
        });

        const branches = await Branch.findAll({
            order: [["name", "ASC"]],
        });

        return response.success(
            200,
            {
                categories,
                branches,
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
exports.getStockList = async (query) => {
    try {
        const draw = Number(query.draw) || 1;
        const start = Number(query.start) || 0;
        const length = Number(query.length) || 10;
        const search = query.search ? query.search.trim() : "";

        const where = {
            status: {
                [Op.in]: ["Stock", "Returned"],
            },
        };

        if (query.category) {
            where.category_id = query.category;
        }

        if (query.branch) {
            where.branch_id = query.branch;
        }

        if (search) {
            where[Op.or] = [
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

                {
                    serial_number: {
                        [Op.iLike]: `%${search}%`,
                    },
                },
            ];
        }

        const totalRecords = await Asset.count({
            where: {
                status: {
                    [Op.in]: ["Stock", "Returned"],
                },
            },
        });

        const stockAssets = await Asset.findAndCountAll({
            where,

            include: [
                {
                    model: AssetCategory,
                    attributes: ["category_name"],
                },

                {
                    model: Branch,
                    attributes: ["name"],
                },
            ],

            order: [["asset_code", "ASC"]],
            offset: start,
            limit: length,
        });

        const totalSummary = await Asset.findAll({
            where,

            attributes: [
                [
                    Asset.sequelize.fn("COUNT", Asset.sequelize.col("id")),
                    "totalAssets",
                ],

                [
                    Asset.sequelize.fn(
                        "SUM",
                        Asset.sequelize.col("purchase_price")
                    ),
                    "totalValue",
                ],
            ],
            raw: true,
        });

        return response.success(
            200,

            {
                draw,
                recordsTotal: totalRecords,
                recordsFiltered: stockAssets.count,
                data: stockAssets.rows,
                footer: {
                    totalAssets: Number(totalSummary[0].totalAssets) || 0,
                    totalValue: Number(totalSummary[0].totalValue) || 0,
                },
            },
            "Stock View fetched successfully."
        );
    } catch (error) {
        return response.error(
            500,
            error.message
        );
    }
};
