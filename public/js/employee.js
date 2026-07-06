let employeeTable;
let employeeModal;
let searchTimer;
let deleteModal;
let deleteEmployeeId = null;

document.addEventListener("DOMContentLoaded", () => {
    employeeModal = new bootstrap.Modal(
        document.getElementById("employeeModal")
    );

    deleteModal = new bootstrap.Modal(document.getElementById("deleteModal"));

    document
        .getElementById("deleteModal")
        .addEventListener("hidden.bs.modal", function () {
            deleteEmployeeId = null;
        });

    initializeDataTable();

    registerEvents();
});


// DataTable
function initializeDataTable() {
    employeeTable = new DataTable("#employeeTable", {
        processing: true,
        serverSide: true,
        searching: false,
        ordering: false,

        ajax: async (data, callback) => {
            try {
                const response = await axios.get("/employees/list", {
                    params: {
                        draw: data.draw,
                        start: data.start,
                        length: data.length,
                        search: document.getElementById("search").value.trim(),
                        status: document.getElementById("status").value,
                    },
                });

                callback(response.data);
            } catch (error) {
                callback({
                    draw: data.draw,
                    recordsTotal: 0,
                    recordsFiltered: 0,
                    data: [],
                });
            }
        },

        columns: [
            {
                data: "employee_code",
                defaultContent: "-",
            },

            {
                data: "name",
                defaultContent: "-",
            },

            {
                data: "email",
                defaultContent: "-",
            },

            {
                data: "phone",
                defaultContent: "-",
            },

            {
                data: "designation",
                defaultContent: "-",
            },

            {
                data: "Branch.name",
                defaultContent: "-",
            },

            {
                data: "status",

                render: function (status) {
                    return status
                        ? '<span class="badge bg-success">Active</span>'
                        : '<span class="badge bg-danger">Inactive</span>';
                },
            },

            {
                data: "id",
                orderable: false,
                searchable: false,
                className: "text-center",

                render: function (id) {
                    return `
                
                        <div class="d-flex justify-content-center align-items-center gap-3">
                
                            <i
                                class="bi bi-pencil-square edit-btn fs-5 text-dark"
                                role="button"
                                data-id="${id}"
                                title="Edit">
                            </i>
                
                            <i
                                class="bi bi-trash delete-btn fs-5 text-danger"
                                role="button"
                                data-id="${id}"
                                title="Delete">
                            </i>
                
                        </div>
                
                    `;
                },
            },
        ],

        language: {
            emptyTable: "No employees found.",
        },
    });
}

// Events
function registerEvents() {
    document.getElementById("search").addEventListener("keyup", handleSearch);

    document.getElementById("status").addEventListener("change", function () {
        employeeTable.ajax.reload();
    });

    document
        .getElementById("addEmployeeBtn")
        .addEventListener("click", openAddEmployeeModal);

    document
        .getElementById("saveEmployeeBtn")
        .addEventListener("click", saveEmployee);

    document
        .querySelector("#employeeTable tbody")
        .addEventListener("click", handleTableAction);

    document
        .getElementById("confirmDeleteBtn")
        .addEventListener("click", confirmDeleteEmployee);
}

// Search
function handleSearch() {
    clearTimeout(searchTimer);

    searchTimer = setTimeout(function () {
        employeeTable.ajax.reload();
    }, 500);
}

// Table Actions
async function handleTableAction(event) {
    const editButton = event.target.closest(".edit-btn");

    if (editButton) {
        const employeeId = editButton.dataset.id;

        try {
            const response = await axios.get(`/employees/edit/${employeeId}`);

            const employee = response.data.data;
            document.getElementById("employeeId").value = employee.id;
            document.getElementById("employeeCode").value =
                employee.employee_code;
            document.getElementById("employeeName").value = employee.name;
            document.getElementById("employeeEmail").value = employee.email;
            document.getElementById("employeePhone").value = employee.phone;
            document.getElementById("designation").value = employee.designation;
            document.getElementById("branchId").value = employee.branch_id;
            document.getElementById("employeeStatus").value =
                employee.status.toString();
            document.getElementById("employeeModalTitle").innerText =
                "Edit Employee";
            document.getElementById("saveEmployeeBtn").innerText =
                "Update Employee";

            clearValidation();
            employeeModal.show();
        } catch (error) {
            toastr.error(
                error.response?.data?.message || "Unable to fetch employee."
            );
        }

        return;
    }

    const deleteButton = event.target.closest(".delete-btn");

    if (deleteButton) {
        deleteEmployeeId = deleteButton.dataset.id;

        document.getElementById("deleteMessage").innerText =
            "Are you sure you want to delete this employee?";

        deleteModal.show();
    }
}

// Modal
function openAddEmployeeModal() {
    document.getElementById("employeeModalTitle").innerText = "Add Employee";
    document.getElementById("saveEmployeeBtn").innerText = "Save Employee";
    document.getElementById("employeeForm").reset();
    document.getElementById("employeeId").value = "";

    clearValidation();
    employeeModal.show();
}

// Save Employee
async function saveEmployee() {
    const employeeId = document.getElementById("employeeId").value;
    const saveButton = document.getElementById("saveEmployeeBtn");

    const payload = {
        employee_code: document.getElementById("employeeCode").value.trim(),
        name: document.getElementById("employeeName").value.trim(),
        email: document.getElementById("employeeEmail").value.trim(),
        phone: document.getElementById("employeePhone").value.trim(),
        designation: document.getElementById("designation").value.trim(),
        branch_id: document.getElementById("branchId").value,
        status: document.getElementById("employeeStatus").value,
    };

    const isValid = validateRequired([
        {
            id: "employeeCode",
            errorId: "employeeCodeError",
            message: "Employee code is required.",
        },

        {
            id: "employeeName",
            errorId: "employeeNameError",
            message: "Employee name is required.",
        },

        {
            id: "employeeEmail",
            errorId: "employeeEmailError",
            message: "Email is required.",
        },

        {
            id: "employeePhone",
            errorId: "employeePhoneError",
            message: "Phone is required.",
        },

        {
            id: "designation",
            errorId: "designationError",
            message: "Designation is required.",
        },

        {
            id: "branchId",
            errorId: "branchIdError",
            message: "Branch is required.",
        },
    ]);

    if (!isValid) {
        return;
    }

    saveButton.disabled = true;
    saveButton.innerText = employeeId ? "Updating..." : "Saving...";

    try {
        let response;

        if (employeeId) {
            response = await axios.post(
                `/employees/update/${employeeId}`,

                payload
            );
        } else {
            response = await axios.post(
                "/employees/store",

                payload
            );
        }

        toastr.success(response.data.message);
        employeeModal.hide();
        document.getElementById("employeeForm").reset();
        employeeTable.ajax.reload(null, false);
    } catch (error) {
        toastr.error(
            error.response?.data?.message || "Unable to save employee."
        );
    } finally {
        saveButton.disabled = false;

        saveButton.innerText = employeeId ? "Update Employee" : "Save Employee";
    }
}
    // Delete Confirmation  
    async function confirmDeleteEmployee() {
        const deleteButton = document.getElementById("confirmDeleteBtn");

        deleteButton.disabled = true;

        deleteButton.innerText = "Deleting...";

        try {
            const response = await axios.delete(
                `/employees/delete/${deleteEmployeeId}`
            );

            deleteModal.hide();

            toastr.success(response.data.message);

            employeeTable.ajax.reload(null, false);
        } catch (error) {
            toastr.error(
                error.response?.data?.message || "Unable to delete employee."
            );
        } finally {
            deleteButton.disabled = false;

            deleteButton.innerText = "Delete";

            deleteEmployeeId = null;
        }
    }

// Clear Validation
function clearValidation() {
    const errors = document.querySelectorAll("#employeeForm .text-danger");

    errors.forEach(function (element) {
        element.innerText = "";
    });
}
