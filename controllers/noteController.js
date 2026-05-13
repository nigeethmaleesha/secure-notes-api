const Note = require("../models/Note");

// Create note
const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        message: "Title and content are required"
      });
    }

    const note = await Note.create({
      user: req.user._id,
      title,
      content
    });

    res.status(201).json({
      message: "Note created successfully",
      note
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Get logged-in user's notes
const getMyNotes = async (req, res) => {
  try {
    const notes = await Note.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      count: notes.length,
      notes
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Update note
const updateNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    const note = await Note.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!note) {
      return res.status(404).json({
        message: "Note not found"
      });
    }

    note.title = title || note.title;
    note.content = content || note.content;

    const updatedNote = await note.save();

    res.status(200).json({
      message: "Note updated successfully",
      note: updatedNote
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Delete note
const deleteNote = async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!note) {
      return res.status(404).json({
        message: "Note not found"
      });
    }

    await note.deleteOne();

    res.status(200).json({
      message: "Note deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createNote,
  getMyNotes,
  updateNote,
  deleteNote
};