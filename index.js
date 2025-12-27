const express = require("express");
const app = express();
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

const details = {};

app.get("/", (req, res) => {
  res.render("index");
});

app.get("/form", (req, res) => {
  res.render("form");
});

app.get("/submit", (req, res) => {
  res.render("submit", { details: details });
});

app.post("/submit", (req, res) => {
  details.name = req.body.name; // Update global
  details.email = req.body.email;
  details.age = req.body.age;
  details.color = req.body.color;

  res.redirect("/submit");

  console.log(details);
});

app.listen(4400, () => {
  console.log("running!!");
});
