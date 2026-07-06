module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("employees", {
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },

            employee_code: {
                type: Sequelize.STRING(20),
                allowNull: false,
                unique: true,
            },

            name: {
                type: Sequelize.STRING(100),
                allowNull: false,
            },

            email: {
                type: Sequelize.STRING(100),
                allowNull: false,
                unique: true,
            },

            phone: {
                type: Sequelize.STRING(15),
                allowNull: false,
            },

            designation: {
                type: Sequelize.STRING(100),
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
                onDelete: "RESTRICT",
            },

            status: {
                type: Sequelize.BOOLEAN,
                allowNull: false,
                defaultValue: true,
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

        // Index
        await queryInterface.addIndex("employees", ["employee_code"]);
        await queryInterface.addIndex("employees", ["name"]);
        await queryInterface.addIndex("employees", ["branch_id"]);
        await queryInterface.addIndex("employees", ["status"]);
    },

    async down(queryInterface) {
        await queryInterface.dropTable("employees");
    },
};
