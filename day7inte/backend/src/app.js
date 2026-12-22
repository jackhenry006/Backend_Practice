const express = require("express");
const NotesModel = require("./models/notes.model");
const connectDB = require("./config/db");
const notesRoute = require("./routes/notes.route");
const cors = require("cors");
const app = express();

connectDB();

app.get("/", (req, res) => {
  res.send("ok got it is working ");
});

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());

app.use("/notes", notesRoute);

module.exports = app;
