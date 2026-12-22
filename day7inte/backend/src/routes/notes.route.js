const express = require("express");

const {
  createNotesController,
  getAllNotesController,
  getSingleNoteController,
  updateNotesController,
  deleteNotesController,
  updateSingleEntity,
} = require("../controllers/notes.controller");

const router = express.Router();

router.post("/create", createNotesController);
router.get("/allnotes", getAllNotesController);
router.get("/singlenotes", getSingleNoteController);
router.put("/:id", updateNotesController);
router.patch("/:id/singleup", updateSingleEntity);
router.delete("/:id", deleteNotesController);
module.exports = router;
