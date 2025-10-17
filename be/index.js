const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const router = require('../back/router');
const cloudinaryTest = require('../back/config/cloudinary');
const cors = require('cors');
dotenv.config();

mongoose.connect(process.env.MONGODB_URL)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB...', err));

const app = express();

app.use(cors({
    origin: [
        'http://localhost:5173',
        'http://localhost:3001'
    ],
    methods:['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));

app.use(express.json());

app.use('/api', router);
// app.use("/api/cloudinary", cloudinaryTest);

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});