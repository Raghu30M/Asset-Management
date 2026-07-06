let stockTable;
let searchTimer;

document.addEventListener("DOMContentLoaded", () => {
    initializeDataTable();

    registerEvents();
});

// DataTable
function initializeDataTable() {
    stockTable = new DataTable("#stockTable", {
        processing: true,
        serverSide: true,
        searching: false,
        ordering: false,
        responsive: true,

        ajax: async (data, callback) => {
            try {
                const response = await axios.get("/stock-view/list", {
                    params: {
                        draw: data.draw,
                        start: data.start,
                        length: data.length,
                        search: document.getElementById("search").value.trim(),
                        category:
                            document.getElementById("filterCategory").value,
                        branch: document.getElementById("filterBranch").value,
                    },
                });

                callback(response.data);
                updateFooter(response.data.footer);
            } catch {
                callback({
                    draw: data.draw,
                    recordsTotal: 0,
                    recordsFiltered: 0,
                    data: [],
                });

                updateFooter({
                    totalAssets: 0,
                    totalValue: 0,
                });
            }
        },

        columns: [
            {
                data: "asset_code",
            },

            {
                data: "asset_name",
            },

            {
                data: "serial_number",
            },

            {
                data: "AssetCategory.category_name",
            },

            {
                data: "Branch.name",
            },

            {
                data: "purchase_price",
                className: "text-end",

                render: function (price) {
                    if (price == null) {
                        return "-";
                    }

                    return Number(price).toLocaleString(
                        "en-IN",

                        {
                            maximumFractionDigits: 0,
                        }
                    );
                },
            },
        ],

        language: {
            emptyTable: "No stock assets found.",
            lengthMenu: "_MENU_ Entries per page",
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
}

// Search
function handleSearch() {
    clearTimeout(searchTimer);

    searchTimer = setTimeout(function () {
        reloadTable();
    }, 500);
}

// Reload
function reloadTable() {
    if (stockTable) {
        stockTable.ajax.reload();
    }
}

// Footer
function updateFooter(footer) {
    document.getElementById("totalAssets").innerText = footer.totalAssets ?? 0;

    document.getElementById("totalValue").innerText =
        "₹ " +
        Number(footer.totalValue ?? 0).toLocaleString(
            "en-IN",

            {
                maximumFractionDigits: 0,
            }
        );
}
