const Note = require('../models/note.model');
const mongoose =require("mongoose")
exports.createNote = async (req, res) => {
    try {
        const { title, content } = req.body;
        const newNote = new Note({
            title,
            content,
            userId: req.userId
        });
        await newNote.save();
        res.status(201).json({ message: 'Note created successfully', note: newNote });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateNote = async (req, res) => {
    try {
        const { noteId } = req.params;
        const note = await Note.findOneAndUpdate(
            { _id: noteId, userId: req.userId },
            req.body,
            { new: true, runValidators: true }
        );
        if (!note) {
            return res.status(404).json({ message: 'Note not found or unauthorized' });
        }
        res.status(200).json({ message: 'Note updated successfully', note });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.replaceNote = async (req, res) => {
    try {

        const { noteId } = req.params;
        const userId = req.userId;

        const note = await Note.findOne({ _id: noteId, userId });

        if (!note) {
            return res.status(404).json({
                message: "note not found"
            });
        }

        const replacedNote = await Note.findOneAndReplace(
            { _id: noteId, userId },
            {
                title: req.body.title,
                content: req.body.content,
                userId
            },
            { new: true }
        );

        return res.status(200).json({
            message: "updated",
            note: replacedNote
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

exports.updateAllUserNotesTitle = async (req, res) => {
    try {
        const { title } = req.body;
        const result = await Note.updateMany(
            { userId: req.userId },
            { title }
        );
        res.status(200).json({ message: 'All notes updated successfully', result });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteNote = async (req, res) => {
    try {

        const { noteId } = req.params;
        const userId = req.userId;

        const note = await Note.findOne({ _id: noteId, userId });

        if (!note) {
            return res.status(404).json({
                message: "note not found"
            });
        }

        await Note.findByIdAndDelete(noteId);

        return res.status(200).json({
            message: "deleted",
            note: note
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

exports.getPaginatedNotes = async (req, res) => {
    try {

        const userId = req.userId;

        let { page = 1, limit = 5 } = req.query;

        page = parseInt(page);
        limit = parseInt(limit);

        const skip = (page - 1) * limit;

        const notes = await Note.find({ userId })
            .sort({ createdAt: -1 }) // descending
            .skip(skip)
            .limit(limit)
            .select("-__v");

        if (!notes.length) {
            return res.status(404).json({
                message: "no notes found"
            });
        }

        return res.status(200).json(notes);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

exports.getNoteById = async (req, res) => {
    try {
        const { id } = req.params;
        const note = await Note.findOne({ _id: id, userId: req.userId });
        if (!note) {
            return res.status(404).json({ message: 'Note not found or unauthorized' });
        }
        res.status(200).json({ note });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getNoteByContent = async (req, res) => {
    try {

        const userId = req.userId;
        const { content } = req.query;

        const note = await Note.findOne({
            userId: userId,
            content: content
        }).select("-__v");

        if (!note) {
            return res.status(404).json({
                message: "not found"
            });
        }

        return res.status(200).json({
            id: note._id,
            title: note.title,
            content: note.content,
            userId: note.userId,
            createdAt: note.createdAt,
            updatedAt: note.updatedAt
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

exports.getNotesWithUserInfo = async (req, res) => {
    try {
        const notes = await Note.find({ userId: req.userId })
            .select('title userId createdAt')
            .populate('userId', 'email');
        res.status(200).json({ notes });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.aggregateNotesWithSearch = async (req, res) => {
    try {

        const userId = req.userId;
        const { title } = req.query;

        const notes = await Note.aggregate([
            {
                $match: {
                    userId: new mongoose.Types.ObjectId(userId),
                    ...(title && {
                        title: { $regex: title, $options: "i" }
                    })
                }
            },
            {
                $lookup: {
                    from: "users",
                    localField: "userId",
                    foreignField: "_id",
                    as: "user"
                }
            },
            {
                $unwind: "$user"
            },
            {
                $project: {
                    title: 1,
                    content: 1,
                    userId: 1,
                    createdAt: 1,
                    updatedAt: 1,
                    "user.name": 1,
                    "user.email": 1
                }
            }
        ]);

        if (!notes.length) {
            return res.status(404).json({
                message: "no notes found"
            });
        }

        return res.status(200).json(notes);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

exports.deleteAllUserNotes = async (req, res) => {
    try {
        const result = await Note.deleteMany({ userId: req.userId });
        res.status(200).json({ message: 'All notes deleted successfully', result });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
