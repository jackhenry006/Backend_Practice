const express = require("express");

const {
  createNotesController,
  getAllNotesController,
  getSingleNoteController,
  updateNotesController,
  deleteNotesController,
} = require("../controllers/notes.controller");

const router = express.Router();

router.post("/create", createNotesController);
router.get("/allnotes", getAllNotesController);
router.get("/singlenotes", getSingleNoteController);
router.put("/update", updateNotesController);
router.delete("/delete", deleteNotesController);
module.exports = router;
