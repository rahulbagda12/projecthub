const User = require('../models/User');
const jwt = require('jsonwebtoken');
const path = require('path');
const fs = require('fs');
const xlsx = require('xlsx');

// Generate JWT Token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d'
    });
};

const normalizeRole = (roleValue) => {
    const role = toStringSafe(roleValue).toLowerCase();
    return role === 'admin' ? 'admin' : 'student';
};

const LOGIN_FILE_PATH = path.resolve(__dirname, '../../login.xlsx');

const toStringSafe = (value) => {
    if (value === null || value === undefined) return '';
    return String(value).trim();
};

const normalizeStudentProgramDivision = (programValue, divisionValue) => {
    const program = toStringSafe(programValue);
    const division = toStringSafe(divisionValue);

    if (program === 'BSc IT') {
        if (/^F[1-2]$/i.test(division)) {
            return { program: 'BSc IT', division: division.toUpperCase() };
        }
        return { program: 'BSc IT', division: 'F1' };
    }

    if (program === 'BCA') {
        if (/^C([1-9]|10)$/i.test(division)) {
            return { program: 'BCA', division: division.toUpperCase() };
        }
        return { program: 'BCA', division: 'C1' };
    }

    return { program: 'BCA', division: 'C1' };
};

const normalizeRegisterPayload = ({ name, enrno, email, password, role, program, division }) => {
    const normalizedRole = normalizeRole(role);
    const normalizedName = toStringSafe(name);
    const normalizedEnrno = toStringSafe(enrno);
    const normalizedEmail = toStringSafe(email).toLowerCase();
    const normalizedPassword = toStringSafe(password);

    if (normalizedRole === 'admin') {
        return {
            name: normalizedName,
            enrno: normalizedEnrno || undefined,
            email: normalizedEmail,
            password: normalizedPassword,
            role: 'admin',
            program: 'admin',
            division: 'admin'
        };
    }

    const normalizedProgramDivision = normalizeStudentProgramDivision(program, division);

    return {
        name: normalizedName,
        enrno: normalizedEnrno,
        email: normalizedEmail,
        password: normalizedPassword,
        role: 'student',
        program: normalizedProgramDivision.program,
        division: normalizedProgramDivision.division
    };
};

// @desc    Register user (Admin or Student)
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
    try {
        const normalizedPayload = normalizeRegisterPayload(req.body || {});

        if (!normalizedPayload.name || !normalizedPayload.email || !normalizedPayload.password) {
            return res.status(400).json({
                success: false,
                message: 'Please provide name, email and password'
            });
        }

        if (normalizedPayload.role === 'student' && !normalizedPayload.enrno) {
            return res.status(400).json({
                success: false,
                message: 'Enrollment number is required for student accounts'
            });
        }

        const existingByEmail = await User.findOne({ email: normalizedPayload.email });
        if (existingByEmail) {
            return res.status(400).json({
                success: false,
                message: 'Email is already registered'
            });
        }

        if (normalizedPayload.enrno) {
            const existingByEnrno = await User.findOne({ enrno: normalizedPayload.enrno });
            if (existingByEnrno) {
                return res.status(400).json({
                    success: false,
                    message: 'Enrollment number is already registered'
                });
            }
        }

        const user = await User.create(normalizedPayload);

        res.status(201).json({
            success: true,
            message: `${user.role === 'admin' ? 'Admin' : 'Student'} account created successfully`,
            data: {
                _id: user._id,
                name: user.name,
                enrno: user.enrno,
                email: user.email,
                role: user.role,
                program: user.program,
                division: user.division,
                token: generateToken(user._id)
            }
        });
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error during registration'
        });
    }
};

const loadLoginRows = () => {
    if (!fs.existsSync(LOGIN_FILE_PATH)) {
        throw new Error('login.xlsx file not found');
    }

    const workbook = xlsx.readFile(LOGIN_FILE_PATH, { cellDates: false });
    const firstSheetName = workbook.SheetNames[0];

    if (!firstSheetName) {
        throw new Error('login.xlsx does not contain any sheet');
    }

    const rows = xlsx.utils.sheet_to_json(workbook.Sheets[firstSheetName], { defval: '' });

    return rows.map((row) => {
        const normalizedRow = {};
        Object.keys(row).forEach((key) => {
            normalizedRow[toStringSafe(key).toLowerCase()] = row[key];
        });

        const roleValue = toStringSafe(normalizedRow.role).toLowerCase();
        const role = roleValue === 'admin' ? 'admin' : 'student';
        const enrno = toStringSafe(normalizedRow.enrno);
        const mobile = toStringSafe(normalizedRow.mobile);
        const name = toStringSafe(normalizedRow.name) || enrno;

        if (role === 'admin') {
            return {
                enrno,
                mobile,
                role,
                name,
                program: 'admin',
                division: 'admin'
            };
        }

        const normalizedProgramDivision = normalizeStudentProgramDivision(
            normalizedRow.program,
            normalizedRow.division
        );

        return {
            enrno,
            mobile,
            role,
            name,
            program: normalizedProgramDivision.program,
            division: normalizedProgramDivision.division
        };
    }).filter((row) => row.enrno && row.mobile);
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
    try {
        const { enrno, password } = req.body;
        const normalizedEnrno = toStringSafe(enrno);
        const normalizedPassword = toStringSafe(password);

        if (!normalizedEnrno || !normalizedPassword) {
            return res.status(400).json({
                success: false,
                message: 'Please provide enrno and password'
            });
        }

        let user = await User.findOne({
            $or: [
                { enrno: normalizedEnrno },
                { email: normalizedEnrno.toLowerCase() }
            ]
        });

        if (user) {
            const isPasswordMatch = await user.comparePassword(normalizedPassword);

            if (!isPasswordMatch) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid enrno or password'
                });
            }

            return res.json({
                success: true,
                message: 'Login successful',
                data: {
                    _id: user._id,
                    name: user.name,
                    enrno: user.enrno,
                    email: user.email,
                    role: user.role,
                    program: user.program,
                    division: user.division,
                    token: generateToken(user._id)
                }
            });
        }

        const loginRows = loadLoginRows();
        const matchingRow = loginRows.find(
            (row) => row.enrno.toLowerCase() === normalizedEnrno.toLowerCase() && row.mobile === normalizedPassword
        );

        if (!matchingRow) {
            return res.status(401).json({
                success: false,
                message: 'Invalid enrno or password'
            });
        }

        const generatedEmail = `${matchingRow.enrno}@student.edu`;
        const legacyEmail = `${matchingRow.enrno}@student.local`;
        user = await User.findOne({ enrno: matchingRow.enrno });

        if (!user) {
            user = await User.findOne({
                $or: [
                    { email: generatedEmail },
                    { email: legacyEmail }
                ]
            });
        }

        if (!user) {
            user = await User.create({
                enrno: matchingRow.enrno,
                name: matchingRow.name,
                email: generatedEmail,
                password: matchingRow.mobile,
                role: matchingRow.role,
                program: matchingRow.program,
                division: matchingRow.division
            });
        } else {
            const nextValues = {
                enrno: matchingRow.enrno,
                name: matchingRow.name,
                role: matchingRow.role,
                program: matchingRow.program,
                division: matchingRow.division
            };

            if (!user.email || user.email === generatedEmail || user.email.endsWith('@student.local') || user.email.endsWith('@student.edu')) {
                nextValues.email = generatedEmail;
            }

            await User.updateOne({ _id: user._id }, { $set: nextValues });
            user = await User.findById(user._id);
        }

        res.json({
            success: true,
            message: 'Login successful',
            data: {
                _id: user._id,
                name: user.name,
                enrno: user.enrno,
                email: user.email,
                role: user.role,
                program: user.program,
                division: user.division,
                token: generateToken(user._id)
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error during login'
        });
    }
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
    try {
        res.json({
            success: true,
            data: {
                _id: req.user._id,
                name: req.user.name,
                enrno: req.user.enrno,
                email: req.user.email,
                role: req.user.role,
                program: req.user.program,
                division: req.user.division
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};
