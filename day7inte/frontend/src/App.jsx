import React from "react";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import NoteCard from "./components/NoteCard";
const App = () => {
  const [allNotes, setAllNotes] = useState([]);
  const [isDataForUpdate, setIsDataForUpdate] = useState(false);
  const [noteIdForUpdate, setNoteIdForUpdate] = useState(null);
  const [formValues, setFormValues] = useState({
    title: "",
    description: "",
  });
  const handelChange = (e) => {
    setFormValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  let getAllNotes = async () => {
    try {
      let res = await axios.get("http://localhost:3000/notes/allnotes");
      setAllNotes(res.data.data);
      console.log(res);
    } catch (error) {
      console.log("errro in the get all notes api ", error);
    }
  };

  useEffect(() => {
    getAllNotes();
  }, []);

  const handelSubmit = async (e) => {
    e.preventDefault();

    //Api call
    if (isDataForUpdate) {
      let res = await axios.put(
        `http://localhost:3000/notes/${noteIdForUpdate}`,
        formValues,
      );
    } else {
      //Api call for create
      let res = await axios.post(
        "http://localhost:3000/notes/create",
        formValues,
      );

      console.log(formValues);
    }

    setFormValues({
      title: "",
      description: "",
    });
    setIsDataForUpdate(false);
    setNoteIdForUpdate(null);

    await getAllNotes();
  };

  let deleteNote = async (id) => {
    try {
      let res = await axios.delete(`http://localhost:3000/notes/${id}`);
      console.log(res);
      await getAllNotes();
    } catch (error) {
      console.log("error in delete note Api", error);
    }
  };

  let noteForUpdate = async (note) => {
    console.log(note);
    setIsDataForUpdate(true);
    setNoteIdForUpdate(note._id);
    setFormValues({
      title: note.title,
      description: note.description,
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Notes App
        </h1>

        <form
          onSubmit={handelSubmit}
          className="bg-white p-6 rounded-xl shadow-lg"
        >
          <div className="mb-5">
            <label className="block text-gray-700 font-semibold mb-2">
              Title
            </label>

            <input
              onChange={handelChange}
              name="title"
              type="text"
              value={formValues.title}
              placeholder="Enter note title"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-5">
            <label className="block text-gray-700 font-semibold mb-2">
              Description
            </label>

            <textarea
              name="description"
              onChange={handelChange}
              value={formValues.description}
              rows="5"
              placeholder="Enter note description"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none resize-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition"
          >
            ADD
          </button>
        </form>
      </div>

      <div>
        {allNotes.map((val) => (
          <NoteCard
            key={val._id}
            note={val}
            deleteNote={deleteNote}
            noteForUpdate={noteForUpdate}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
