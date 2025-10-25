import express from "express";
import employees from "./db/employees.js";

const app = express();

app.route("/").get((req, res) => {
  res.send("Hello employees!");
});

app.route("/employees").get((req, res) => {
  res.send(employees);
});

app.route("/employees/random").get((req, res) => {
  const randomEmployee = Math.floor(Math.random() * employees.length);

  const getRandomEmployee = employees[randomEmployee];

  res.send(getRandomEmployee);
});

app.route("/employees/:id").get((req, res) => {
  const { id } = req.params;

  const singleEmployee = employees.find((employee) => {
    return employee.id === Number(id);
  });

  console.log(singleEmployee);
  if (!singleEmployee) {
    return res
      .status(404)
      .send({ Message: `No employee with the id of ${id}` });
  }

  res.send(singleEmployee);
});

export default app;
