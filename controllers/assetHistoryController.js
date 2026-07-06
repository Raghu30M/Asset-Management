const assetHistoryService = require("../services/assetHistoryService");

// Index
exports.index = async (req, res) => {
    try {
        const result = await assetHistoryService.getPageData();
        return res.render("asset-history/asset-history", {
            title: "Asset History",
            activeMenu: "asset-history",
            assets: result.data.assets,
            employees: result.data.employees,
        });
    } catch (error) {
        return res.render("asset-history/asset-history", {
            title: "Asset History",
            activeMenu: "asset-history",
            assets: [],
            employees: [],
        });
    }
};

// List
exports.getHistory = async (req, res) => {
    try {
        const result = await assetHistoryService.getHistory(req.query);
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
