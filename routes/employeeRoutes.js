const router = require("express").Router();

const employeeController = require("../controllers/employeeController");

// Index
router.get("/", employeeController.employeePage);

// List
router.get("/list", employeeController.getEmployees);

// Create
router.post("/store", employeeController.store);

// Edit
router.get("/edit/:id", employeeController.edit);

// Update
router.post("/update/:id", employeeController.update);

// Delete
router.delete("/delete/:id", employeeController.delete);

module.exports = router;