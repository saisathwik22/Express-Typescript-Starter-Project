'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.sequelize.query(`
      CREATE TABLE IF NOT EXISTS Users(
        id int Auto_Increment PRIMARY KEY,
        name varchar(255),
        email varchar(255),
        updatedAt DATETIME,
        createdAt DATETIME
      )
    `)
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.sequelize.query(`Drop Table Users`)
  }
};
