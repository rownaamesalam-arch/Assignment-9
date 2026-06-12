const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        validate: {
            validator: function(v) {
                return v !== v.toUpperCase();
            },
            message: props => `${props.value} is not a valid title! Title should not be entirely uppercase.`
        }
    },
    content: {
        type: String,
        required: [true, 'Content is required']
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'UserId is required']
    }
}, {
    timestamps: true
});

const Note = mongoose.model('Note', noteSchema);
module.exports = Note;
