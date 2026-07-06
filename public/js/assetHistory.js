let historyTable;
let searchTimer;

document.addEventListener("DOMContentLoaded", () => {
    initializeTable();
    registerEvents();
});

// Datatable
function initializeTable() {
    historyTable = new DataTable("#historyTable", {
        processing: true,
        serverSide: true,
        searching: false,
        ordering: false,

        ajax: async (data, callback) => {
            try {
                const response = await axios.get(
                    "/asset-history/list",

                    {
                        params: {
                            draw: data.draw,
                            start: data.start,
                            length: data.length,
                            search: document.getElementById("search").value,
                            asset: document.getElementById("asset").value,
                            employee: document.getElementById("employee").value,
                            status: document.getElementById("status").value,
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
                data: "Asset.asset_code",
                defaultContent: "-",
            },

            {
                data: "Asset.asset_name",
                defaultContent: "-",
            },

            {
                data: "Asset.serial_number",
                defaultContent: "-",
            },

            {
                data: "Asset.AssetCategory.category_name",
                defaultContent: "-",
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
                data: "remarks",
                defaultContent: "-",
            },

            {
                data: "created_at",

                render: function (date) {
                    return new Date(date).toLocaleString(
                        "en-IN",

                        {
                            dateStyle: "medium",

                            timeStyle: "short",
                        }
                    );
                },
            },
        ],

        language: {
            emptyTable: "No history found.",
        },
    });
}

// Events
function registerEvents() {
    document.getElementById("search").addEventListener("keyup", function () {
        clearTimeout(searchTimer);

        searchTimer = setTimeout(function () {
            historyTable.ajax.reload();
        }, 500);
    });

    document.getElementById("asset").addEventListener("change", reloadTable);
    document.getElementById("employee").addEventListener("change", reloadTable);
    document.getElementById("status").addEventListener("change", reloadTable);
}

// Helper
function reloadTable() {
    historyTable.ajax.reload();
}
