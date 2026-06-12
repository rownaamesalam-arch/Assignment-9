const express = require('express');
const mongoose = require('mongoose');
const userRoutes = require('./src/routes/user.routes');
const noteRoutes = require('./src/routes/note.routes');
require('dotenv').config();

const app = express();
app.use(express.json());


const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/sticky-notes';
mongoose.connect(MONGODB_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));


app.use('/users', userRoutes);
app.use('/notes', noteRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
