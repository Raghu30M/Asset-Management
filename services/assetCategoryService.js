const { Op } = require("sequelize");
const AssetCategory = require("../models/assetCategory");

const response = require("../utils/response");

// List
exports.getCategories = async (query) => {
    try {
        const draw = Number(query.draw) || 1;
        const start = Number(query.start) || 0;
        const length = Number(query.length) || 10;
        const search = (query.search || "").trim();

        const where = {};

        if (search) {
            where.category_name = {
                [Op.iLike]: `${search}%`,
            };
        }

        const categories = await AssetCategory.findAndCountAll({
            where,
            order: [["id", "DESC"]],
            offset: start,
            limit: length,
        });

        return response.success(
            200,
            {
                draw,
                recordsTotal: categories.count,
                recordsFiltered: categories.count,
                data: categories.rows,
            },
            "Categories fetched successfully."
        );
    } catch (error) {
        return response.error(
            500,
            error.message
        );
    }
};

// Create
exports.createCategory = async (data) => {
    try {
        const categoryExists = await AssetCategory.findOne({
            where: {
                category_name: data.category_name,
            },
        });

        if (categoryExists) {
            return response.error(
                409,
                "Category already exists."
            );
        }

        await AssetCategory.create({
            category_name: data.category_name,
        });

        return response.success(
            201,
            null,
            "Category created successfully."
        );
    } catch (error) {
        return response.error(
            500,
            error.message
        );
    }
};

// Edit
exports.getCategoryById = async (id) => {
    try {
        const category = await AssetCategory.findByPk(id);

        if (!category) {
            return response.error(404, "Category not found.");
        }

        return response.success(
            200,
            category,
            "Category fetched successfully."
        );
    } catch (error) {
        return response.error(500, error.message);
    }
};

// Update
exports.updateCategory = async (id, data) => {
    try {
        const category = await AssetCategory.findByPk(id);

        if (!category) {
            return response.error(404, "Category not found.");
        }

        const exists = await AssetCategory.findOne({
            where: {
                category_name: data.category_name,

                id: {
                    [Op.ne]: id,
                },
            },
        });

        if (exists) {
            return response.error(409, "Category already exists.");
        }

        await category.update({
            category_name: data.category_name,
        });

        return response.success(200, null, "Category updated successfully.");
    } catch (error) {
        return response.error(500, error.message);
    }
};

// Delete
exports.deleteCategory = async (id) => {
    try {
        const category = await AssetCategory.findByPk(id);

        if (!category) {
            return response.error(404, "Category not found.");
        }

        await category.destroy();
        return response.success(200, null, "Category deleted successfully.");
    } catch (error) {
        return response.error(500, error.message);
    }
};
