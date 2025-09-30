const sequelize = require("../utils/dbconnection");
const Student = require("./student");
const Course = require("./course");


Student.belongsToMany(Course, { through: "StudentCourses" });
Course.belongsToMany(Student, { through: "StudentCourses" });

module.exports = { sequelize, Student, Course };
