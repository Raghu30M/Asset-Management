const { Op } = require("sequelize");
const Employee = require("../models/employee");
const Branch = require("../models/branch");
const response = require("../utils/response");

// Branch List
exports.getBranches = async () => {
    try {
        const branches = await Branch.findAll({
            attributes: ["id", "name"],
            order: [["name", "ASC"]],
        });

        return response.success(
            200,
            branches,
            "Branches fetched successfully."
        );
    } catch (error) {
        return response.error(500, error.message);
    }
};

// List
exports.getEmployees = async (query) => {
    try {
        const draw = Number(query.draw) || 1;
        const start = Number(query.start) || 0;
        const length = Number(query.length) || 10;
        const search = (query.search || "").trim();
        const status = query.status;

        const where = {};

        if (search) {
            where[Op.or] = [
                {
                    employee_code: {
                        [Op.iLike]: `${search}%`,
                    },
                },

                {
                    name: {
                        [Op.iLike]: `${search}%`,
                    },
                },

                {
                    email: {
                        [Op.iLike]: `${search}%`,
                    },
                },
            ];
        }

        if (status !== "") {
            where.status = status === "true";
        }

        const employees = await Employee.findAndCountAll({
            where,

            include: [
                {
                    model: Branch,
                    attributes: ["id", "name"],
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
                recordsTotal: employees.count,
                recordsFiltered: employees.count,
                data: employees.rows,
            },

            "Employees fetched successfully."
        );
    } catch (error) {
        return response.error(
            500,

            error.message
        );
    }
};

// Create
exports.createEmployee = async (data) => {
    try {
        data.branch_id = Number(data.branch_id);
        data.status = data.status === "true";

        const employeeCodeExists = await Employee.findOne({
            where: {
                employee_code: data.employee_code,
            },
        });

        if (employeeCodeExists) {
            return response.error(
                409,

                "Employee code already exists."
            );
        }

        const emailExists = await Employee.findOne({
            where: {
                email: data.email,
            },
        });

        if (emailExists) {
            return response.error(
                409,

                "Email already exists."
            );
        }

        await Employee.create({
            employee_code: data.employee_code,
            name: data.name,
            email: data.email,
            phone: data.phone,
            designation: data.designation,
            branch_id: data.branch_id,
            status: data.status,
        });

        return response.success(
            201,
            null,
            "Employee created successfully."
        );
    } catch (error) {
        return response.error(
            500,
            error.message
        );
    }
};

// Edit
exports.getEmployeeById = async (id) => {
    try {
        const employee = await Employee.findByPk(id);

        if (!employee) {
            return response.error(
                404,
                "Employee not found."
            );
        }

        return response.success(
            200,
            employee,
            "Employee fetched successfully."
        );
    } catch (error) {
        return response.error(
            500,
            error.message
        );
    }
};

// Update
exports.updateEmployee = async (id, data) => {
    try {
        data.branch_id = Number(data.branch_id);
        data.status = data.status === "true";

        const employee = await Employee.findByPk(id);

        if (!employee) {
            return response.error(404, "Employee not found.");
        }

        const employeeCodeExists = await Employee.findOne({
            where: {
                employee_code: data.employee_code,

                id: {
                    [Op.ne]: id,
                },
            },
        });

        if (employeeCodeExists) {
            return response.error(409, "Employee code already exists.");
        }

        const emailExists = await Employee.findOne({
            where: {
                email: data.email,

                id: {
                    [Op.ne]: id,
                },
            },
        });

        if (emailExists) {
            return response.error(409, "Email already exists.");
        }

        await employee.update({
            employee_code: data.employee_code,
            name: data.name,
            email: data.email,
            phone: data.phone,
            designation: data.designation,
            branch_id: data.branch_id,
            status: data.status,
        });

        return response.success(200, null, "Employee updated successfully.");
    } catch (error) {
        return response.error(500, error.message);
    }
};

// Delete
exports.deleteEmployee = async (id) => {
    try {
        const employee = await Employee.findByPk(id);

        if (!employee) {
            return response.error(404, "Employee not found.");
        }

        await employee.destroy();
        return response.success(200, null, "Employee deleted successfully.");
    } catch (error) {
        return response.error(500, error.message);
    }
};
