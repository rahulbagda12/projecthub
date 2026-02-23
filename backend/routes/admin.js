const express = require('express');
const router = express.Router();
const {
    getAllProjects,
    updateProjectStatus,
    editProject,
    deleteProject,
    downloadFile
} = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/auth');

// Admin routes
router.get('/projects', protect, adminOnly, getAllProjects);
router.put('/projects/:id/status', protect, adminOnly, updateProjectStatus);
router.put('/projects/:id', protect, adminOnly, editProject);
router.delete('/projects/:id', protect, adminOnly, deleteProject);
router.get('/download/:id/:type', protect, adminOnly, downloadFile);

module.exports = router;
