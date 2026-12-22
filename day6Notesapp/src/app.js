const express = require("express");
const NotesModel = require("./models/notes.model");
const connectDB = require("./config/db");
const notesRoute = require("./routes/notes.route");
const app = express();
const cors = require("cors");
connectDB();

app.get("/", (req, res) => {
  res.send("ok got it is working ");
});

app.use(express.json());

app.use("/notes", notesRoute);

module.exports = app;
