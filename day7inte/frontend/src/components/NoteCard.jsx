import React from "react";

const NoteCard = ({ note, deleteNote, noteForUpdate }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md border border-gray-200">
      <h2 className="text-xl font-bold text-gray-800 mb-3">{note.title}</h2>

      <p className="text-gray-600 leading-relaxed mb-5">{note.description}</p>

      <div className="flex gap-3">
        <button
          onClick={() => noteForUpdate(note)}
          className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          Update
        </button>

        <button
          onClick={() => deleteNote(note._id)}
          className="flex-1 bg-red-600 text-white py-2 rounded-lg font-medium hover:bg-red-700 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default NoteCard;
