const { DataTypes } = require("sequelize");
const sequelize = require("../utils/dbconnection");

const Student = sequelize.define("Student", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

module.exports = Student;
