const { DataTypes } = require("sequelize");
const sequelize = require("../utils/dbconnection");

const Course = sequelize.define("Course", {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

module.exports = Course;
