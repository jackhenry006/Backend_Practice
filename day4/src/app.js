const express = require("express");
const app = express();

const connectDb = require("./config/db");
const NotesModel = require("./models/notes.model");
connectDb();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("I am the backend");
});

app.post("/create", async (req, res) => {
  let { title, description } = req.body;

  const newNote = await NotesModel.create({
    title,
    description,
  });

  res.send({
    success: true,
    message: "Note Created Successfully",
    data: newNote,
  });
});

module.exports = app;
