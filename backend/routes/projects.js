const express = require('express');
const router = express.Router();
const { submitProject, getMySubmissions, getProject } = require('../controllers/projectController');
const { protect, studentOnly } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Student routes
router.post('/submit', protect, studentOnly, upload.fields([
    { name: 'zipFile', maxCount: 1 },
    { name: 'pdfFile', maxCount: 1 }
]), submitProject);

router.get('/my-submissions', protect, studentOnly, getMySubmissions);
router.get('/:id', protect, getProject);

module.exports = router;
