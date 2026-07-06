let assetTable;
let assetModal;
let deleteModal;
let searchTimer;
let deleteAssetId = null;

document.addEventListener("DOMContentLoaded", () => {
    assetModal = new bootstrap.Modal(document.getElementById("assetModal"));
    deleteModal = new bootstrap.Modal(document.getElementById("deleteModal"));

    initializeDataTable();
    registerEvents();
});


// DataTable
function initializeDataTable() {
    assetTable = new DataTable("#assetTable", {
        processing: true,
        serverSide: true,
        searching: false,
        ordering: false,

        ajax: async (data, callback) => {
            try {
                const response = await axios.get(
                    "/assets/list",
                    {
                        params: {
                            draw: data.draw,
                            start: data.start,
                            length: data.length,
                            search: document
                                .getElementById("search")
                                .value.trim(),
                            category:
                                document.getElementById("filterCategory").value,
                            branch: document.getElementById("filterBranch")
                                .value,
                            status: document.getElementById("filterStatus")
                                .value,
                        },
                    }
                );

                callback(response.data);
            } catch {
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
                data: "asset_code",
                defaultContent: "-",
            },

            {
                data: "asset_name",
                defaultContent: "-",
            },

            {
                data: "AssetCategory.category_name",
                defaultContent: "-",
            },

            {
                data: "serial_number",
                defaultContent: "-",
            },

            {
                data: "Branch.name",
                defaultContent: "-",
            },

            {
                data: "purchase_price",
                className: "text-end",

                render: function (price) {
                    if (price == null) {
                        return "-";
                    }

                    return Number(price).toLocaleString("en-IN", {
                        maximumFractionDigits: 0,
                    });
                },
            },

            {
                data: "Employee.name",
                defaultContent: "-",
            },

            {
                data: "status",

                render: function (status) {
                    switch (status) {
                        case "Stock":
                            return '<span class="badge bg-success">Stock</span>';

                        case "Assigned":
                            return '<span class="badge bg-primary">Assigned</span>';

                        case "Returned":
                            return '<span class="badge bg-warning text-dark">Returned</span>';

                        case "Scrap":
                            return '<span class="badge bg-dark">Scrap</span>';

                        default:
                            return "-";
                    }
                },
            },

            {
                data: "id",
                orderable: false,
                className: "text-center",

                render: function (id) {
                    return `

                        <div class="d-flex justify-content-center gap-3">

                            <i
                                class="bi bi-pencil-square edit-btn fs-5 text-dark"
                                role="button"
                                data-id="${id}">
                            </i>

                            <i
                                class="bi bi-trash delete-btn fs-5 text-danger"
                                role="button"
                                data-id="${id}">
                            </i>

                        </div>

                    `;
                },
            },
        ],

        language: {
            emptyTable: "No assets found.",
        },
    });
}


// Events
function registerEvents() {
    document.getElementById("search").addEventListener("keyup", handleSearch);

    document
        .getElementById("filterCategory")
        .addEventListener("change", reloadTable);

    document
        .getElementById("filterBranch")
        .addEventListener("change", reloadTable);

    document
        .getElementById("filterStatus")
        .addEventListener("change", reloadTable);

    document.getElementById("status").addEventListener("change", function () {
        toggleEmployeeDropdown();

        toggleSections();
    });

    document
        .getElementById("addAssetBtn")
        .addEventListener("click", openAddAssetModal);
}

function toggleSections() {
    const isEdit = document.getElementById("assetId").value !== "";
    const status = document.getElementById("status").value;

    document.getElementById("statusSection").style.display = isEdit
        ? ""
        : "none";
    document.getElementById("employeeSection").style.display = "none";
    document.getElementById("returnReasonSection").style.display = "none";

    if (!isEdit) {
        return;
    }

    if (status === "Assigned") {
        document.getElementById("employeeSection").style.display = "";
    }

    if (status === "Returned") {
        document.getElementById("employeeSection").style.display = "";

        document.getElementById("returnReasonSection").style.display = "";
    }
}

// Search
function handleSearch() {
    clearTimeout(searchTimer);

    searchTimer = setTimeout(function () {
        assetTable.ajax.reload();
    }, 500);
}

// Table Actions
async function handleTableAction(event) {
    const editButton = event.target.closest(".edit-btn");

    if (editButton) {
        const assetId = editButton.dataset.id;

        try {
            const response = await axios.get(`/assets/edit/${assetId}`);
            const asset = response.data.data;
            document.getElementById("assetId").value = asset.id;
            document.getElementById("assetCode").value = asset.asset_code;
            document.getElementById("assetName").value = asset.asset_name;
            document.getElementById("categoryId").value = asset.category_id;
            document.getElementById("serialNumber").value = asset.serial_number;
            document.getElementById("purchaseDate").value = asset.purchase_date;
            document.getElementById("purchasePrice").value =
                asset.purchase_price;
            document.getElementById("branchId").value = asset.branch_id;
            document.getElementById("status").value = asset.status;
            document.getElementById("employeeId").value =
                asset.employee_id || "";
            toggleEmployeeDropdown();
            toggleSections();
            document.getElementById("assetModalTitle").innerText = "Edit Asset";
            document.getElementById("saveAssetBtn").innerText = "Update Asset";

            clearValidation();
            assetModal.show();
        } catch (error) {
            toastr.error(
                error.response?.data?.message || "Unable to fetch asset."
            );
        }
        return;
    }

    const deleteButton = event.target.closest(".delete-btn");

    if (deleteButton) {
        deleteAssetId = deleteButton.dataset.id;
        document.getElementById("deleteMessage").innerText =
            "Are you sure you want to delete this asset?";
        deleteModal.show();
    }
}

function reloadTable() {
    assetTable.ajax.reload();
}


// Delete Asset
async function confirmDeleteAsset() {
    if (!deleteAssetId) {
        return;
    }

    const button = document.getElementById("confirmDeleteBtn");
    button.disabled = true;
    button.innerText = "Deleting...";

    try {
        const response = await axios.delete(`/assets/delete/${deleteAssetId}`);
        toastr.success(response.data.message);
        deleteModal.hide();
        assetTable.ajax.reload(null, false);
    } catch (error) {
        toastr.error(
            error.response?.data?.message || "Unable to delete asset."
        );
    } finally {
        button.disabled = false;
        button.innerText = "Delete";
        deleteAssetId = null;
    }
}


// Helpers
function reloadTable() {
    if (assetTable) {
        assetTable.ajax.reload();
    }
}

function resetAssetForm() {
    document.getElementById("assetForm").reset();
    document.getElementById("assetId").value = "";
    document.getElementById("employeeId").disabled = true;
    document.getElementById("returnReason").value = "";

    toggleSections();
    clearValidation();
}

document
    .getElementById("assetModal")
    .addEventListener("hidden.bs.modal", function () {
        resetAssetForm();
    });

// Add/Edt Modal
async function openAddAssetModal() {
    document.getElementById("assetForm").reset();
    document.getElementById("purchaseDate").max = new Date()
        .toISOString()
        .split("T")[0];
    document.getElementById("assetId").value = "";
    document.getElementById("assetModalTitle").innerText = "Add Asset";
    document.getElementById("saveAssetBtn").innerText = "Save Asset";

    try {
        const response = await axios.get("/assets/generate-code");
        document.getElementById("assetCode").value = response.data.data;
    } catch {
        document.getElementById("assetCode").value = "";
    }

    toggleEmployeeDropdown();
    toggleSections();
    clearValidation();
    assetModal.show();
}

// Employee Dropdown
function toggleEmployeeDropdown() {
    const status = document.getElementById("status").value;
    const employee = document.getElementById("employeeId");

    if (status === "Assigned" || status === "Returned") {
        employee.disabled = false;
        return;
    }

    employee.value = "";
    employee.disabled = true;
}


document.getElementById("saveAssetBtn").addEventListener("click", saveAsset);
document
    .querySelector("#assetTable tbody")
    .addEventListener("click", handleTableAction);
document
    .getElementById("confirmDeleteBtn")
    .addEventListener("click", confirmDeleteAsset);
document
    .getElementById("deleteModal")
    .addEventListener("hidden.bs.modal", function () {
        deleteAssetId = null;
    });


// Save Asset
async function saveAsset() {
    const assetId = document.getElementById("assetId").value;
    const saveButton = document.getElementById("saveAssetBtn");

    clearValidation();

    const payload = {
        asset_code: document.getElementById("assetCode").value,
        asset_name: document.getElementById("assetName").value.trim(),
        category_id: document.getElementById("categoryId").value,
        serial_number: document.getElementById("serialNumber").value.trim(),
        purchase_date: document.getElementById("purchaseDate").value,
        purchase_price: document.getElementById("purchasePrice").value,
        branch_id: document.getElementById("branchId").value,
        employee_id: document.getElementById("employeeId").value,
        status: assetId ? document.getElementById("status").value : "Stock",
        return_reason: document.getElementById("returnReason").value.trim(),
    };

    const isValid = validateRequired([
        {
            id: "assetName",
            errorId: "assetNameError",
            message: "Asset model is required.",
        },

        {
            id: "categoryId",
            errorId: "categoryError",
            message: "Category is required.",
        },

        {
            id: "serialNumber",
            errorId: "serialNumberError",
            message: "Serial number is required.",
        },

        {
            id: "purchaseDate",
            errorId: "purchaseDateError",
            message: "Purchase date is required.",
        },

        {
            id: "purchasePrice",
            errorId: "purchasePriceError",
            message: "Purchase price is required.",
        },

        {
            id: "branchId",
            errorId: "branchError",
            message: "Branch is required.",
        },
    ]);

    if (!isValid) {
        return;
    }

    saveButton.disabled = true;
    saveButton.innerText = assetId ? "Updating..." : "Saving...";

    try {
        let response;

        if (assetId) {
            response = await axios.post(
                `/assets/update/${assetId}`,
                payload
            );
        } else {
            response = await axios.post(
                "/assets/store",
                payload
            );
        }

        toastr.success(response.data.message);
        assetModal.hide();
        document.getElementById("assetForm").reset();
        assetTable.ajax.reload(null, false);
    } catch (error) {
        toastr.error(error.response?.data?.message || "Unable to save asset.");
    } finally {
        saveButton.disabled = false;

        saveButton.innerText = assetId ? "Update Asset" : "Save Asset";
    }
}

// Validation
function validateAsset(data) {
    let valid = true;

    if (!data.asset_name) {
        document.getElementById("assetNameError").innerText =
            "Asset model is required.";
        valid = false;
    }

    if (!data.category_id) {
        document.getElementById("categoryError").innerText =
            "Category is required.";
        valid = false;
    }

    if (!data.serial_number) {
        document.getElementById("serialNumberError").innerText =
            "Serial number is required.";
        valid = false;
    }

    if (!data.purchase_date) {
        document.getElementById("purchaseDateError").innerText =
            "Purchase date is required.";
        valid = false;
    }

    if (!data.purchase_price) {
        document.getElementById("purchasePriceError").innerText =
            "Purchase price is required.";
        valid = false;
    }

    if (!data.branch_id) {
        document.getElementById("branchError").innerText =
            "Branch is required.";
        valid = false;
    }

    if (
        (data.status === "Assigned" || data.status === "Returned") &&
        !data.employee_id
    ) {
        document.getElementById("employeeError").innerText =
            "Employee is required.";
        valid = false;
    }
    return valid;
}

// Clear Validation
function clearValidation() {
    document
        .querySelectorAll("#assetForm .is-invalid")
        .forEach(function (element) {
            element.classList.remove("is-invalid");
        });

    document
        .querySelectorAll("#assetForm .text-danger")
        .forEach(function (element) {
            element.innerText = "";
        });
}