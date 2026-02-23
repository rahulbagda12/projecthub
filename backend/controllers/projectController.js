const Project = require('../models/Project');
const fs = require('fs');
const path = require('path');

// @desc    Submit new project
// @route   POST /api/projects/submit
// @access  Private (Student)
exports.submitProject = async (req, res) => {
    try {
        const { title, program, division, description } = req.body;

        const existingSubmission = await Project.findOne({ student: req.user._id });
        if (existingSubmission) {
            return res.status(409).json({
                success: false,
                message: 'You have already submitted a project.'
            });
        }

        // Validation
        if (!title || !program || !division || !description) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields'
            });
        }

        if (!req.files || !req.files.zipFile || !req.files.pdfFile) {
            return res.status(400).json({
                success: false,
                message: 'Please upload both ZIP and PDF files'
            });
        }

        // Create project
        const project = await Project.create({
            student: req.user._id,
            studentName: req.user.name,
            studentEmail: req.user.email,
            title,
            program,
            division,
            description,
            zipFile: {
                filename: req.files.zipFile[0].originalname,
                path: req.files.zipFile[0].path,
                size: req.files.zipFile[0].size
            },
            pdfFile: {
                filename: req.files.pdfFile[0].originalname,
                path: req.files.pdfFile[0].path,
                size: req.files.pdfFile[0].size
            }
        });

        res.status(201).json({
            success: true,
            message: 'Project submitted successfully',
            data: project
        });
    } catch (error) {
        console.error('Submit project error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Server error during project submission'
        });
    }
};

// @desc    Get student's own submissions
// @route   GET /api/projects/my-submissions
// @access  Private (Student)
exports.getMySubmissions = async (req, res) => {
    try {
        const projects = await Project.find({ student: req.user._id })
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            count: projects.length,
            data: projects
        });
    } catch (error) {
        console.error('Get submissions error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error fetching submissions'
        });
    }
};

// @desc    Get single project
// @route   GET /api/projects/:id
// @access  Private
exports.getProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id)
            .populate('student', 'name email program division')
            .populate('reviewedBy', 'name');

        if (!project) {
            return res.status(404).json({
                success: false,
                message: 'Project not found'
            });
        }

        // Students can only view their own projects, admins can view all
        if (req.user.role === 'student' && project.student._id.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to view this project'
            });
        }

        res.json({
            success: true,
            data: project
        });
    } catch (error) {
        console.error('Get project error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error fetching project'
        });
    }
};
