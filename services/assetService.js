const { Op } = require("sequelize");
const sequelize = require("../config/database");

const Asset = require("../models/asset");
const AssetCategory = require("../models/assetCategory");
const Branch = require("../models/branch");
const Employee = require("../models/employee");
const AssetHistory = require("../models/assetHistory");

const response = require("../utils/response");

// Branch, Employee and Category List
exports.getPageData = async () => {
    try {
        const categories = await AssetCategory.findAll({
            attributes: ["id", "category_name"],
            order: [["category_name", "ASC"]],
        });

        const branches = await Branch.findAll({
            attributes: ["id", "name"],
            order: [["name", "ASC"]],
        });

        const employees = await Employee.findAll({
            where: {
                status: true,
            },
            attributes: ["id", "name"],
            order: [["name", "ASC"]],
        });

        return response.success(
            200,
            {
                categories,
                branches,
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

// Generate Asset Code
exports.generateAssetCode = async () => {
    try {
        const lastAsset = await Asset.findOne({
            attributes: ["asset_code"],
            order: [["id", "DESC"]],
        });

        if (!lastAsset) {
            return response.success(
                200,
                "AST0001",
                "Asset code generated."
            );
        }

        const number = Number(lastAsset.asset_code.replace("AST", ""));
        const next = number + 1;
        const code = `AST${String(next).padStart(4, "0")}`;

        return response.success(
            200,
            code,
            "Asset code generated."
        );
    } catch (error) {
        return response.error(
            500,
            error.message
        );
    }
};

// List
exports.getAssets = async (query) => {
    try {
        const draw = Number(query.draw) || 1;
        const start = Number(query.start) || 0;
        const length = Number(query.length) || 10;
        const search = query.search ? query.search.trim() : "";
        const where = {};

        where.status = {

            [Op.ne]: "Scrap"
        
        };

        if (query.category) {
            where.category_id = query.category;
        }

        if (query.branch) {
            where.branch_id = query.branch;
        }

        if (query.status) {
            where.status = query.status;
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

        const totalRecords = await Asset.count();
        const assets = await Asset.findAndCountAll({
            where,
            include: [
                {
                    model: AssetCategory,
                    attributes: ["id", "category_name"],
                },

                {
                    model: Branch,
                    attributes: ["id", "name"],
                },

                {
                    model: Employee,
                    attributes: ["id", "name"],
                    required: false,
                },
            ],

            order: [["id", "DESC"]],
            offset: start,
            limit: length,
        });

        return response.success(
            200,
            {
                draw,
                recordsTotal: totalRecords,
                recordsFiltered: assets.count,
                data: assets.rows,
            },
            "Assets fetched successfully."
        );
    } catch (error) {
        return response.error(
            500,
            error.message
        );
    }
};

// Create
exports.createAsset = async (data) => {
    const transaction = await sequelize.transaction();

    try {
        data.serial_number = data.serial_number.trim().toUpperCase();

        const today = new Date().toISOString().split("T")[0];

        if (data.purchase_date > today) {
            await transaction.rollback();

            return response.error(
                400,
                "Purchase date cannot be greater than today."
            );
        }

        const assetCodeResult = await exports.generateAssetCode();

        if (!assetCodeResult.status) {
            await transaction.rollback();
            return assetCodeResult;
        }

        const serialExists = await Asset.findOne({
            where: {
                serial_number: data.serial_number,
            },
            transaction,
        });

        if (serialExists) {
            await transaction.rollback();
            return response.error(409, "Serial number already exists.");
        }

        if (
            (data.status === "Assigned" || data.status === "Returned") &&
            !data.employee_id
        ) {
            await transaction.rollback();
            return response.error(400, "Employee is required.");
        }

        const asset = await Asset.create(
            {
                asset_code: assetCodeResult.data,
                asset_name: data.asset_name,
                category_id: data.category_id,
                serial_number: data.serial_number,
                purchase_date: data.purchase_date,
                purchase_price: data.purchase_price,
                branch_id: data.branch_id,
                employee_id:
                    data.status === "Stock" || data.status === "Scrap"
                        ? null
                        : data.employee_id,

                status: data.status,
            },
            {
                transaction,
            }
        );

        await AssetHistory.create(
            {
                asset_id: asset.id,
                employee_id: asset.employee_id,
                status: asset.status,
                remarks: "Asset Created",
            },
            {
                transaction,
            }
        );

        await transaction.commit();
        return response.success(
            201,
            null,
            "Asset created successfully."
        );
    } catch (error) {
        await transaction.rollback();

        return response.error(
            500,
            error.message
        );
    }
};

// Edit
exports.getAssetById = async (id) => {
    try {
        const asset = await Asset.findByPk(id);

        if (!asset) {
            return response.error(404, "Asset not found.");
        }

        return response.success(200, asset, "Asset fetched successfully.");
    } catch (error) {
        return response.error(500, error.message);
    }
};

// Update
exports.updateAsset = async (id, data) => {
    const transaction = await sequelize.transaction();

    try {
        data.serial_number = data.serial_number.trim().toUpperCase();

        const today = new Date().toISOString().split("T")[0];

        if (data.purchase_date > today) {
            await transaction.rollback();

            return response.error(
                400,
                "Purchase date cannot be greater than today."
            );
        }

        const asset = await Asset.findByPk(id, {
            transaction,
        });

        if (!asset) {
            await transaction.rollback();
            return response.error(404, "Asset not found.");
        }

        const previousStatus = asset.status;
        const previousEmployee = asset.employee_id;
        const serialExists = await Asset.findOne({
            where: {
                serial_number: data.serial_number,

                id: {
                    [Op.ne]: id,
                },
            },

            transaction,
        });

        if (serialExists) {
            await transaction.rollback();

            return response.error(409, "Serial number already exists.");
        }

        if (
            (data.status === "Assigned" || data.status === "Returned") &&
            !data.employee_id
        ) {
            await transaction.rollback();
            return response.error(400, "Employee is required.");
        }

        await asset.update(
            {
                asset_name: data.asset_name,
                category_id: data.category_id,
                serial_number: data.serial_number,
                purchase_date: data.purchase_date,
                purchase_price: data.purchase_price,
                branch_id: data.branch_id,
                employee_id:
                    data.status === "Stock" || data.status === "Scrap"
                        ? null
                        : data.employee_id,

                status: data.status,
            },
            {
                transaction,
            }
        );

        if (
            previousStatus !== data.status ||
            previousEmployee != asset.employee_id
        ) {
            let remarks = "";

            switch (data.status) {
                case "Assigned":
                    remarks = "Assigned to Employee";

                    break;

                case "Returned":
                    remarks = "Returned by Employee";

                    if (data.return_reason) {
                        remarks += ` (${data.return_reason})`;
                    }

                    break;
                case "Stock":
                    remarks = "Returned Asset Added to Stock";

                    break;

                case "Scrap":
                    remarks = "Asset Scrapped";

                    break;
            }

            await AssetHistory.create(
                {
                    asset_id: asset.id,

                    employee_id: asset.employee_id,

                    status: asset.status,

                    remarks,
                },
                {
                    transaction,
                }
            );
        }

        await transaction.commit();

        return response.success(
            200,

            null,

            "Asset updated successfully."
        );
    } catch (error) {
        await transaction.rollback();

        return response.error(
            500,

            error.message
        );
    }
};

// Delete
exports.deleteAsset = async (id) => {
    try {
        const asset = await Asset.findByPk(id);

        if (!asset) {
            return response.error(404, "Asset not found.");
        }

        await asset.destroy();
        return response.success(200, null, "Asset deleted successfully.");
    } catch (error) {
        return response.error(500, error.message);
    }
};
