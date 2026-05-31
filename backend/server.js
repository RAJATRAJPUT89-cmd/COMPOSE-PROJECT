const express = require("express");
const app = express();

app.use(express.json());

// fake DB
let users = [];

// health check
app.get("/health", (req, res) => {
  res.json({ status: "OK", service: "cloud-api" });
});

// get users
app.get("/users", (req, res) => {
  res.json(users);
});

// add user
app.post("/users", (req, res) => {
  const { name } = req.body;

  users.push({ id: users.length + 1, name });

  res.json({
    message: "User added",
    users
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
