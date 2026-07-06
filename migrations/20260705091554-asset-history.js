module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("asset_history", {
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false,
            },

            asset_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: "assets",
                    key: "id",
                },
                onUpdate: "CASCADE",
                onDelete: "CASCADE",
            },

            employee_id: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: "employees",
                    key: "id",
                },
                onUpdate: "CASCADE",
                onDelete: "SET NULL",
            },

            status: {
                type: Sequelize.ENUM(
                    "Stock",
                    "Assigned",
                    "Returned",
                    "Scrap"
                ),
                allowNull: false,
            },

            remarks: {
                type: Sequelize.STRING(255),
                allowNull: false,
            },

            created_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
            },
        });
    },

    async down(queryInterface) {
        await queryInterface.dropTable("asset_history");

        await queryInterface.sequelize.query(
            'DROP TYPE IF EXISTS "enum_asset_history_status";'
        );
    },
};
