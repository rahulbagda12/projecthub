const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    enrno: {
        type: String,
        trim: true,
        unique: true,
        sparse: true
    },
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, 'Please enter a valid email']
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: 6
    },
    role: {
        type: String,
        enum: ['student', 'admin'],
        default: 'student'
    },
    program: {
        type: String,
        required: [true, 'Program is required'],
        enum: ['BCA', 'BSc IT', 'admin']
    },
    division: {
        type: String,
        required: [true, 'Division is required'],
        validate: {
            validator: function (v) {
                if (this.program === 'admin') return v === 'admin';
                if (this.program === 'BCA') return /^C([1-9]|10)$/.test(v);
                if (this.program === 'BSc IT') return /^F[1-2]$/.test(v);
                return false;
            },
            message: props => `${props.value} is not a valid division for the selected program!`
        }
    }
}, {
    timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        return next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

// Compare password method
userSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
