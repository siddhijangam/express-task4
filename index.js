const express = require("express");
const app = express();

app.use(express.static("public/"));

// routing defined
app.get("/", (req, res) => {
  res.render("home.ejs");
});

app.get("/about", (req, res) => {
  const obj = {
    id: 1,
    name: "siddhi",
    email: "jangamsiddhi@gmail.com",
  };
  res.send(obj);
});

app.get("/contact", (req, res) => {
  const obj = {
    Mobile_Number: 1234567891,
    email: "jangamsiddhi@gmail.com",
  };
  res.send(obj);
});

app.get("/skills", (req, res) => {
  const skill = ["HTML", "JS", "CSS", "ReactJS", "NodeJS", "Express JS"];
  const obj = { skill: skill };
  res.render("skills.ejs", obj);
});

// fallback routing
app.use((req, res) => {
  res.render("404.ejs");
});

const PORT = 3000;
const HOST = "127.0.0.1";

app.listen(PORT, HOST, () => {
  console.log(`Server is running up...on http://${HOST}:${PORT}`);
});
