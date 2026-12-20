const { default: mongoose } = require("mongoose");

const NotesSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
    minlength: [20, "Minimum Length should be 20"],
  },
});

const NotesModel = mongoose.model("NotesModel", NotesSchema);
module.exports = NotesModel;
