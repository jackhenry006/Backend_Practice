const express = require("express");
const app = express();
app.use(express.json());

let users = [];

app.post("/create", (req, res) => {
  let body = req.body;
  users.push(body);
  res.send("Users Saved Sucessfully");
});

app.get("/", (req, res) => {
  res.send(users);
});

app.delete("/delete/:id", (req, res) => {
  let { id } = req.params;
  let userData = users.filter((val) => val.id !== id);
  users = userData;
  res.send(userData);
});

app.put("/update/:id", (req, res) => {
  const body = req.body;
  let { id } = req.params;

  let updateUser = users.map((val) => (val.id === id ? { ...val, body } : val));
  res.send(updateUser);
});

app.listen(3000, () => {
  console.log("Server is running on the port");
});
