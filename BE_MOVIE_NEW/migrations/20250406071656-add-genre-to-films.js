"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("Films", "genre", {
      type: Sequelize.STRING,
      allowNull: true, // Cho phép null nếu không bắt buộc
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("Films", "genre");
  },
};
