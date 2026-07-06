const stockViewService = require("../services/stockViewService");

// Index
exports.index = async (req, res) => {
    try {
        const result = await stockViewService.getPageData();
        return res.render("stock-view/stock-view", {
            title: "Stock View",
            activeMenu: "stock-view",
            categories: result.data.categories,
            branches: result.data.branches,
        });
    } catch (error) {
        return res.render("stock-view/stock-view", {
            title: "Stock View",
            activeMenu: "stock-view",
            categories: [],
            branches: [],
        });
    }
};

// List
exports.getStockList = async (req, res) => {
    try{
        const result = await stockViewService.getStockList(req.query);
        return res.status(result.statusCode).json({
            draw: result.data.draw,
            recordsTotal: result.data.recordsTotal,
            recordsFiltered: result.data.recordsFiltered,
            data: result.data.data,
            footer: result.data.footer,
        });
    }
    catch (error) {
        return res.json({
            draw: Number(req.query.draw) || 1,
            recordsTotal: 0,
            recordsFiltered: 0,
            data: [],
            footer: [],
        });
    }
};
