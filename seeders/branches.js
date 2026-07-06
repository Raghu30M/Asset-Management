module.exports = {
    async up(queryInterface) {
        await queryInterface.bulkInsert("branches", [
            {
                name: "Coimbatore",
                created_at: new Date(),
                updated_at: new Date(),
            },
            {
                name: "Salem",
                created_at: new Date(),
                updated_at: new Date(),
            },
            {
                name: "Chennai",
                created_at: new Date(),
                updated_at: new Date(),
            },
        ]);
    },

    async down(queryInterface) {
        await queryInterface.bulkDelete("branches", null, {});
    },
};
