const express = require('express');
const router = express.Router();
const noteController = require('../controllers/note.controller');
const auth = require('../middleware/auth.middleware');

router.post('/', auth, noteController.createNote);
router.patch('/all', auth, noteController.updateAllUserNotesTitle);
router.patch('/:noteId', auth, noteController.updateNote);
router.put('/replace/:noteId', auth, noteController.replaceNote);
router.delete('/:noteId', auth, noteController.deleteNote);
router.get('/paginate-sort', auth, noteController.getPaginatedNotes);
router.get('/note-by-content', auth, noteController.getNoteByContent);
router.get('/note-with-user', auth, noteController.getNotesWithUserInfo);
router.get('/aggregate', auth, noteController.aggregateNotesWithSearch);
router.get('/:id', auth, noteController.getNoteById);
router.delete('/', auth, noteController.deleteAllUserNotes);

module.exports = router;
