const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    studentName: {
        type: String,
        required: true
    },
    studentEmail: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: [true, 'Project title is required'],
        trim: true
    },
    program: {
        type: String,
        required: [true, 'Program is required'],
        enum: ['BCA', 'BSc IT']
    },
    division: {
        type: String,
        required: [true, 'Division is required']
    },
    description: {
        type: String,
        required: [true, 'Project description is required'],
        minlength: 50,
        maxlength: 2000
    },
    zipFile: {
        filename: String,
        path: String,
        size: Number,
        uploadedAt: {
            type: Date,
            default: Date.now
        }
    },
    pdfFile: {
        filename: String,
        path: String,
        size: Number,
        uploadedAt: {
            type: Date,
            default: Date.now
        }
    },
    status: {
        type: String,
        enum: ['Pending', 'Approved', 'Rejected'],
        default: 'Pending'
    },
    adminRemarks: {
        type: String,
        default: ''
    },
    reviewedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    reviewedAt: {
        type: Date
    }
}, {
    timestamps: true
});

// Index for faster queries
projectSchema.index({ student: 1, status: 1 });
projectSchema.index({ program: 1, division: 1 });

module.exports = mongoose.model('Project', projectSchema);
