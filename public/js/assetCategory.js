let categoryTable;
let assetCategoryModal;
let deleteModal;
let searchTimer;
let deleteCategoryId = null;

document.addEventListener("DOMContentLoaded", () => {
    assetCategoryModal = new bootstrap.Modal(
        document.getElementById("assetCategoryModal")
    );

    document
        .getElementById("deleteModal")
        .addEventListener("hidden.bs.modal", function () {
            deleteCategoryId = null;
        });

    deleteModal = new bootstrap.Modal(document.getElementById("deleteModal"));

    initializeDataTable();
    registerEvents();
});

// Datatable
function initializeDataTable() {
    categoryTable = new DataTable("#categoryTable", {
        processing: true,
        serverSide: true,
        searching: false,
        ordering: false,

        ajax: async (data, callback) => {
            try {
                const response = await axios.get(
                    "/asset-categories/list",
                    {
                        params: {
                            draw: data.draw,
                            start: data.start,
                            length: data.length,
                            search: document
                                .getElementById("search")
                                .value.trim(),
                        },
                    }
                );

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
                data: "category_name",
                defaultContent: "-",
            },

            {
                data: "id",
                width: "90px",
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
            emptyTable: "No categories found.",
        },
    });
}

// Events
function registerEvents() {
    document
        .getElementById("search")
        .addEventListener("keyup", handleSearch);

    document
        .getElementById("addCategoryBtn")
        .addEventListener("click", openAddCategoryModal);

    document
        .getElementById("saveCategoryBtn")
        .addEventListener("click", saveCategory);

    document
        .querySelector("#categoryTable tbody")
        .addEventListener("click", handleTableAction);

    document
        .getElementById("confirmDeleteBtn")
        .addEventListener("click", confirmDeleteCategory);
}

// Search
function handleSearch() {
    clearTimeout(searchTimer);

    searchTimer = setTimeout(function () {
        categoryTable.ajax.reload();
    }, 500);
}

// Table Actions
async function handleTableAction(event) {
    const editButton = event.target.closest(".edit-btn");

    if (editButton) {
        const categoryId = editButton.dataset.id;

        try {
            const response = await axios.get(
                `/asset-categories/edit/${categoryId}`
            );

            const category = response.data.data;

            document.getElementById("categoryId").value = category.id;
            document.getElementById("categoryName").value =
                category.category_name;
            document.getElementById("assetCategoryModalTitle").innerText =
                "Edit Asset Category";
            document.getElementById("saveCategoryBtn").innerText =
                "Update Category";

            clearValidation();
            assetCategoryModal.show();
        } catch (error) {
            toastr.error(
                error.response?.data?.message || "Unable to fetch category."
            );
        }
        return;
    }

    const deleteButton = event.target.closest(".delete-btn");

    if (deleteButton) {
        deleteCategoryId = deleteButton.dataset.id;

        document.getElementById("deleteMessage").innerText =
            "Are you sure you want to delete this category?\n\nDeleting this category will also delete all associated assets.";
        deleteModal.show();
    }
}

// Add/Edit Open Modal
function openAddCategoryModal() {
    document.getElementById("assetCategoryModalTitle").innerText =
        "Add Asset Category";
    document.getElementById("saveCategoryBtn").innerText = "Save Category";
    document.getElementById("assetCategoryForm").reset();
    document.getElementById("categoryId").value = "";

    clearValidation();
    assetCategoryModal.show();
}

// Save Category
async function saveCategory() {
    const categoryId = document.getElementById("categoryId").value;
    const saveButton = document.getElementById("saveCategoryBtn");

    const isValid = validateRequired([
        {
            id: "categoryName",
            errorId: "categoryNameError",
            message: "Category name is required.",
        },
    ]);

    if (!isValid) {
        return;
    }

    const payload = {
        category_name: document.getElementById("categoryName").value.trim(),
    };

    saveButton.disabled = true;
    saveButton.innerText = categoryId ? "Updating..." : "Saving...";

    try {
        let response;

        if (categoryId) {
            response = await axios.post(
                `/asset-categories/update/${categoryId}`,

                payload
            );
        } else {
            response = await axios.post(
                "/asset-categories/store",

                payload
            );
        }

        toastr.success(response.data.message);
        assetCategoryModal.hide();
        document.getElementById("assetCategoryForm").reset();

        categoryTable.ajax.reload(null, false);
    } catch (error) {
        toastr.error(
            error.response?.data?.message || "Unable to save category."
        );
    } finally {
        saveButton.disabled = false;
        saveButton.innerText = categoryId ? "Update Category" : "Save Category";
    }
}

// Confirm Delete       
async function confirmDeleteCategory() {
    const button = document.getElementById("confirmDeleteBtn");

    button.disabled = true;
    button.innerText = "Deleting...";

    try {
        const response = await axios.delete(
            `/asset-categories/delete/${deleteCategoryId}`
        );

        deleteModal.hide();
        toastr.success(response.data.message);
        categoryTable.ajax.reload(null, false);
    } catch (error) {
        toastr.error(
            error.response?.data?.message || "Unable to delete category."
        );
    } finally {
        button.disabled = false;
        button.innerText = "Delete";
        deleteCategoryId = null;
    }
}

// Clear Validation 
function clearValidation() {
    document.getElementById("categoryNameError").innerText = "";
}
