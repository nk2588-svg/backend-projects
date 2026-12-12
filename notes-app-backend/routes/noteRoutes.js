import express from 'express';
import mongoose from 'mongoose';
import Note from '../models/Note.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

// Protect all /api/notes routes with JWT authentication
router.use(protect);

// GET /api/notes — Get all notes for the logged-in user
router.get('/', async (req, res) => {
  try {
    const notes = await Note.find({ user: req.user.id }).sort({ updatedAt: -1 });
    res.status(200).json(notes);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch notes', error: error.message });
  }
});

// GET /api/notes/:id — Get a single note belonging to the logged-in user
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid note ID' });
    }

    const note = await Note.findOne({ _id: id, user: req.user.id });

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    res.status(200).json(note);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch note', error: error.message });
  }
});

// POST /api/notes — Create a new note
router.post('/', async (req, res) => {
  try {
    const { title, content, tag } = req.body;

    if (!title || !title.trim() || !content || !content.trim()) {
      return res.status(400).json({ message: 'Note title and content are required' });
    }

    const newNote = await Note.create({
      user: req.user.id,
      title: title.trim(),
      content: content.trim(),
      tag: tag && tag.trim() ? tag.trim() : 'General',
    });

    res.status(201).json(newNote);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create note', error: error.message });
  }
});

// PUT /api/notes/:id — Update an existing note
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid note ID' });
    }

    const { title, content, tag } = req.body;
    const updates = {};

    if (title !== undefined) {
      if (!String(title).trim()) {
        return res.status(400).json({ message: 'Note title cannot be empty' });
      }
      updates.title = String(title).trim();
    }
    if (content !== undefined) {
      if (!String(content).trim()) {
        return res.status(400).json({ message: 'Note content cannot be empty' });
      }
      updates.content = String(content).trim();
    }
    if (tag !== undefined && String(tag).trim()) {
      updates.tag = String(tag).trim();
    }

    const updatedNote = await Note.findOneAndUpdate(
      { _id: id, user: req.user.id },
      updates,
      { new: true, runValidators: true }
    );

    if (!updatedNote) {
      return res.status(404).json({ message: 'Note not found' });
    }

    res.status(200).json(updatedNote);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update note', error: error.message });
  }
});

// DELETE /api/notes/:id — Delete a note
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid note ID' });
    }

    const deletedNote = await Note.findOneAndDelete({ _id: id, user: req.user.id });

    if (!deletedNote) {
      return res.status(404).json({ message: 'Note not found' });
    }

    res.status(200).json({ message: 'Note deleted successfully', deletedNote });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete note', error: error.message });
  }
});

export default router;
