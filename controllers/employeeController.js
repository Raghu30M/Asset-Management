const employeeService = require("../services/employeeService");
const response = require("../utils/response");

// Index
exports.employeePage = async (req, res) => {
    try {
        const branchResponse = await employeeService.getBranches();

        return res.render("employees/employees", {
            title: "Employees",
            activeMenu: "employees",
            branches: branchResponse.data,
        });
    } catch (error) {
        console.log("Employee Page Error:", error.message);

        return res.render("employees/employees", {
            title: "Employees",
            activeMenu: "employees",
            branches: [],
        });
    }
};

// List
exports.getEmployees = async (req, res) => {
    try {
        const result = await employeeService.getEmployees(req.query);
        return res.status(result.statusCode).json(result.data);
    } catch (error) {
        console.log("Employee List Error:", error.message);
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
        const result = await employeeService.createEmployee(req.body);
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
        const result = await employeeService.getEmployeeById(req.params.id);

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
        const result = await employeeService.updateEmployee(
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
exports.delete = async (req, res) => {
    try {
        const result = await employeeService.deleteEmployee(req.params.id);
        return res.status(result.statusCode).json(result);
    } catch (error) {
        return res.status(500).json(response.error(500, error.message));
    }
};
