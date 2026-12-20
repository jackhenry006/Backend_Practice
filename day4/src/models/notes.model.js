const mongoose = require("mongoose");

const notesSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    minlength: 10,
  },
});

const NotesModel = mongoose.model("NotesModel", notesSchema);
module.exports = NotesModel;
