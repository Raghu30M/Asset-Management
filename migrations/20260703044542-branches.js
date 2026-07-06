module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("branches", {
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },

            name: {
                type: Sequelize.STRING(100),
                allowNull: false,
                unique: true,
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
        await queryInterface.addIndex("branches", ["name"]);
    },

    async down(queryInterface) {
        await queryInterface.dropTable("branches");
    },
};
