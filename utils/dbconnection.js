const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("association_db2", "root", "12345", {
  host: "localhost",
  dialect: "mysql",
});

module.exports = sequelize;
