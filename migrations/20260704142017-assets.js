module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("assets", {
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false,
            },

            asset_code: {
                type: Sequelize.STRING(50),
                allowNull: false,
                unique: true,
            },

            asset_name: {
                type: Sequelize.STRING(150),
                allowNull: false,
            },

            category_id: {
                type: Sequelize.INTEGER,
                allowNull: false,

                references: {
                    model: "asset_categories",
                    key: "id",
                },

                onUpdate: "CASCADE",
                onDelete: "CASCADE",
            },

            serial_number: {
                type: Sequelize.STRING(100),
                allowNull: false,
                unique: true,
            },

            purchase_date: {
                type: Sequelize.DATEONLY,
                allowNull: false,
            },

            purchase_price: {
                type: Sequelize.DECIMAL(10, 2),
                allowNull: false,
            },

            branch_id: {
                type: Sequelize.INTEGER,
                allowNull: false,

                references: {
                    model: "branches",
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
                type: Sequelize.ENUM("Stock", "Assigned", "Returned", "Scrap"),
                allowNull: false,
                defaultValue: "Stock",
            },

            created_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
            },

            updated_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
            },
        });
    },

    async down(queryInterface) {
        await queryInterface.dropTable("assets");

        await queryInterface.sequelize.query(
            'DROP TYPE IF EXISTS "enum_assets_status";'
        );
    },
};
