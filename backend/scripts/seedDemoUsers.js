const dotenv = require('dotenv');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');

dotenv.config();

const demoUsers = [
    {
        name: 'Demo Admin',
        enrno: 'ADMIN001',
        email: 'admin.demo@college.edu',
        password: 'Admin@123',
        role: 'admin',
        program: 'admin',
        division: 'admin'
    },
    {
        name: 'Demo Student BCA',
        enrno: 'BCADEMO001',
        email: 'student.bca.demo@college.edu',
        password: 'Student@123',
        role: 'student',
        program: 'BCA',
        division: 'C1'
    },
    {
        name: 'Demo Student BSc IT',
        enrno: 'BSCITDEMO001',
        email: 'student.bscit.demo@college.edu',
        password: 'Student@123',
        role: 'student',
        program: 'BSc IT',
        division: 'F1'
    }
];

const upsertDemoUser = async (payload) => {
    const existingUser = await User.findOne({
        $or: [
            { email: payload.email },
            { enrno: payload.enrno }
        ]
    });

    if (!existingUser) {
        await User.create(payload);
        console.log(`✅ Created ${payload.role} user: ${payload.email}`);
        return;
    }

    existingUser.name = payload.name;
    existingUser.enrno = payload.enrno;
    existingUser.email = payload.email;
    existingUser.role = payload.role;
    existingUser.program = payload.program;
    existingUser.division = payload.division;
    existingUser.password = payload.password;

    await existingUser.save();
    console.log(`♻️  Updated ${payload.role} user: ${payload.email}`);
};

const run = async () => {
    try {
        await connectDB();

        for (const userPayload of demoUsers) {
            await upsertDemoUser(userPayload);
        }

        console.log('🎉 Demo users are ready');
        console.log('Admin: admin.demo@college.edu / Admin@123');
        console.log('Student: BCADEMO001 / Student@123');
        console.log('Student: BSCITDEMO001 / Student@123');
    } catch (error) {
        console.error('❌ Failed to seed demo users:', error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.connection.close();
    }
};

run();
