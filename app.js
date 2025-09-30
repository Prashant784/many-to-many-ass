const express = require("express");
const { sequelize, Student, Course } = require("./models");

const app = express();
app.use(express.json());

sequelize.sync({ force: true }) 
  .then(async () => {
    console.log("Database synced");


    const student1 = await Student.create({ name: "Alice" });
    const student2 = await Student.create({ name: "Bob" });

    const course1 = await Course.create({ title: "Math" });
    const course2 = await Course.create({ title: "Science" });


    await student1.addCourse(course1);
    await student1.addCourse(course2);
    await student2.addCourse(course1);

    console.log("Sample data inserted ");
  })
  .catch(err => console.error("DB sync error:", err));

app.listen(3000, () => console.log("Server running on port 3000"));
