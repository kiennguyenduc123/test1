const express = require('express');
const { getAllCourses, createCourse } = require('../../back/config/controller/courseController');
const upload = require('../config/multer');

const router = express.Router();

router.post('/courses', upload.single('image'), createCourse);
router.get('/getAllCourses', getAllCourses);

module.exports = router;

