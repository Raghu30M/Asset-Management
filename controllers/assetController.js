const assetService = require("../services/assetService");
const response = require("../utils/response");


// Index
exports.index = async (req, res) => {
    try {
        const result = await assetService.getPageData();
        return res.render("assets/assets", {
            title: "Assets",
            activeMenu: "assets",
            categories: result.data.categories,
            branches: result.data.branches,
            employees: result.data.employees,
        });
    } catch (error) {
        return res.render("assets/assets", {
            title: "Assets",
            activeMenu: "assets",
            categories: [],
            branches: [],
            employees: [],
        });
    }
};


// Assest code
exports.generateAssetCode = async (req, res) => {
    try {
        const result = await assetService.generateAssetCode();
        return res.status(result.statusCode).json(result);
    } catch (error) {
        return res.status(500).json(response.error(500, error.message));
    }
};


// List
exports.getAssets = async (req, res) => {
    try {
        const result = await assetService.getAssets(req.query);
        return res.status(result.statusCode).json(result.data);
    } catch (error) {
        return res.json({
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
        const result = await assetService.createAsset(req.body);
        return res.status(result.statusCode).json(result);
    } catch (error) {
        return res.status(500).json(response.error(500, error.message));
    }
};

// Edit
exports.edit = async (req, res) => {
    try {
        const result = await assetService.getAssetById(req.params.id);
        return res.status(result.statusCode).json(result);
    } catch (error) {
        return res.status(500).json(response.error(500, error.message));
    }
};

// Update
exports.update = async (req, res) => {
    try {
        const result = await assetService.updateAsset(
            req.params.id,

            req.body
        );
        return res.status(result.statusCode).json(result);
    } catch (error) {
        return res.status(500).json(response.error(500, error.message));
    }
};

// Delete
exports.delete = async (req, res) => {
    try {
        const result = await assetService.deleteAsset(req.params.id);
        return res.status(result.statusCode).json(result);
    } catch (error) {
        return res.status(500).json(response.error(500, error.message));
    }
};
