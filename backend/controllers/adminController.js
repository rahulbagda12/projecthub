const Project = require('../models/Project');
const fs = require('fs');
const path = require('path');

// @desc    Get all projects with filters
// @route   GET /api/admin/projects
// @access  Private (Admin)
exports.getAllProjects = async (req, res) => {
    try {
        const { program, division, status } = req.query;

        // Build query
        let query = {};
        if (program) query.program = program;
        if (division) query.division = division;
        if (status) query.status = status;

        const projects = await Project.find(query)
            .populate('student', 'name email program division')
            .populate('reviewedBy', 'name')
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            count: projects.length,
            data: projects
        });
    } catch (error) {
        console.error('Get all projects error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error fetching projects'
        });
    }
};

// @desc    Update project status (Approve/Reject)
// @route   PUT /api/admin/projects/:id/status
// @access  Private (Admin)
exports.updateProjectStatus = async (req, res) => {
    try {
        const { status, adminRemarks } = req.body;

        if (!status || !['Approved', 'Rejected', 'Pending'].includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status. Must be Approved, Rejected, or Pending'
            });
        }

        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: 'Project not found'
            });
        }

        project.status = status;
        project.adminRemarks = adminRemarks || '';
        project.reviewedBy = req.user._id;
        project.reviewedAt = Date.now();

        await project.save();

        res.json({
            success: true,
            message: `Project ${status.toLowerCase()} successfully`,
            data: project
        });
    } catch (error) {
        console.error('Update status error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error updating project status'
        });
    }
};

// @desc    Edit project
// @route   PUT /api/admin/projects/:id
// @access  Private (Admin)
exports.editProject = async (req, res) => {
    try {
        const { title, description, adminRemarks } = req.body;

        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: 'Project not found'
            });
        }

        // Update fields
        if (title) project.title = title;
        if (description) project.description = description;
        if (adminRemarks !== undefined) project.adminRemarks = adminRemarks;

        await project.save();

        res.json({
            success: true,
            message: 'Project updated successfully',
            data: project
        });
    } catch (error) {
        console.error('Edit project error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error updating project'
        });
    }
};

// @desc    Delete project
// @route   DELETE /api/admin/projects/:id
// @access  Private (Admin)
exports.deleteProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: 'Project not found'
            });
        }

        // Delete files from filesystem
        try {
            if (project.zipFile && project.zipFile.path && fs.existsSync(project.zipFile.path)) {
                fs.unlinkSync(project.zipFile.path);
            }
            if (project.pdfFile && project.pdfFile.path && fs.existsSync(project.pdfFile.path)) {
                fs.unlinkSync(project.pdfFile.path);
            }
        } catch (fileError) {
            console.error('Error deleting files:', fileError);
        }

        await project.deleteOne();

        res.json({
            success: true,
            message: 'Project deleted successfully'
        });
    } catch (error) {
        console.error('Delete project error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error deleting project'
        });
    }
};

// @desc    Download project file
// @route   GET /api/admin/download/:id/:type
// @access  Private (Admin)
exports.downloadFile = async (req, res) => {
    try {
        const { id, type } = req.params;

        const project = await Project.findById(id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: 'Project not found'
            });
        }

        let filePath, fileName;

        if (type === 'zip') {
            filePath = project.zipFile.path;
            fileName = project.zipFile.filename;
        } else if (type === 'pdf') {
            filePath = project.pdfFile.path;
            fileName = project.pdfFile.filename;
        } else {
            return res.status(400).json({
                success: false,
                message: 'Invalid file type. Must be zip or pdf'
            });
        }

        if (!fs.existsSync(filePath)) {
            return res.status(404).json({
                success: false,
                message: 'File not found on server'
            });
        }

        res.download(filePath, fileName);
    } catch (error) {
        console.error('Download file error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error downloading file'
        });
    }
};
