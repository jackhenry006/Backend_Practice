const NotesModel = require("../models/notes.model");

const createNotesController = async (req, res) => {
  try {
    let { title, description } = req.body;
    let newNote = await NotesModel.create({
      title,
      description,
    });

    res.status(201).json({
      message: "Notes Created Sucessfully",
      data: newNote,
    });
  } catch (error) {
    console.log("error in create", error);
  }
};

const getAllNotesController = async (req, res) => {
  try {
    const allnotes = await NotesModel.find();
    res.status(200).json({
      message: "all notes featched",
      data: allnotes,
    });
  } catch (error) {
    console.log("error in allnotes api", error);
  }
};

const getSingleNoteController = async (req, res) => {
  try {
    let noteId = req.params.id;
    let note = await NotesModel.findById(noteId);
    res.status(200).json({
      message: "Notes featched Sucessfully",
      data: note,
    });
  } catch (error) {
    console.log("the error is in singlenote", error);
  }
};

const updateNotesController = async (req, res) => {
  try {
    let noteId = req.params.id;
    let body = req.body;

    let updatedNote = await NotesModel.findByIdAndUpdate(noteId, body, {
      new: true,
    });

    return res.status(200).json({
      message: "Note updated sucessfully",
      data: updatedNote,
    });
  } catch (error) {
    console.log("The error is in updatenotecontroller", error);
  }
};

const updateSingleEntity = async (req, res) => {
  try {
    let noteId = req.params.id;
    let body = req.body;
    let updatedNote = await NotesModel.findByIdAndUpdate(noteId, body, {
      new: true,
    });

    return res.status(200).json({
      message: "The single entity has updated scucessfully",
      data: updatedNote,
    });
  } catch (error) {
    return res.status(500).json({
      message: "The error is in the single entity",
    });
  }
};

const deleteNotesController = async (req, res) => {
  try {
    let noteId = req.params.id;
    await NotesModel.findByIdAndDelete(noteId);
    return res.status(200).json({
      message: "Note Deleted Sucessfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error in delete",
    });
  }
};
module.exports = {
  createNotesController,
  getAllNotesController,
  getSingleNoteController,
  updateNotesController,
  deleteNotesController,
  updateSingleEntity,
};
