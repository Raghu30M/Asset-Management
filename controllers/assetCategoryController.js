const assetCategoryService = require("../services/assetCategoryService");
const response = require("../utils/response");

// Index
exports.index = (req, res) => {
    return res.render("asset-categories/asset-categories", {
        title: "Asset Categories",
        activeMenu: "asset-categories", 
    });
};

// List
exports.getCategories = async (req, res) => {
    try {
        const result = await assetCategoryService.getCategories(req.query);
        return res.status(result.statusCode).json(result.data);
    } catch (error) {
        return res.status(500).json({
            draw: Number(req.query.draw) || 1,
            recordsTotal: 0,
            recordsFiltered: 0,
            data: [],
        });
    }
};

// Create
exports.store = async (req, res) => {
    try {
        const result = await assetCategoryService.createCategory(req.body);
        return res.status(result.statusCode).json(result);
    } catch (error) {
        return res.status(500).json(
            response.error(
                500,
                error.message
            )
        );
    }
};

// Edit
exports.edit = async (req, res) => {
    try {
        const result = await assetCategoryService.getCategoryById(
            req.params.id
        );
        return res.status(result.statusCode).json(result);
    } catch (error) {
        return res.status(500).json(
            response.error(
                500,
                error.message
            )
        );
    }
};

// Update
exports.update = async (req, res) => {
    try {
        const result = await assetCategoryService.updateCategory(
            req.params.id,
            req.body
        );

        return res.status(result.statusCode).json(result);
    } catch (error) {
        return res.status(500).json(
            response.error(
                500,
                error.message
            )
        );
    }
};

// Delete
exports.destroy = async (req, res) => {
    try {
        const result = await assetCategoryService.deleteCategory(req.params.id);

        return res.status(result.statusCode).json(result);
    } catch (error) {
        return res.status(500).json(
            response.error(
                500,
                error.message
            )
        );
    }
};

