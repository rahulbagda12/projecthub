const User = require('../models/User');

const seedAdmin = async () => {
    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

    if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
        console.log('⚠️  Admin seed skipped: set ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD');
        return;
    }

    const existingUser = await User.findOne({ email: ADMIN_EMAIL });

    if (existingUser) {
        const updates = {};

        if (existingUser.role !== 'admin') {
            updates.role = 'admin';
        }
        if (existingUser.program !== 'admin') {
            updates.program = 'admin';
        }
        if (existingUser.division !== 'admin') {
            updates.division = 'admin';
        }

        if (Object.keys(updates).length > 0) {
            await User.updateOne({ _id: existingUser._id }, { $set: updates });
            console.log('✅ Admin user updated');
        } else {
            console.log('ℹ️  Admin user already exists');
        }

        return;
    }

    await User.create({
        name: ADMIN_NAME,
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
        role: 'admin',
        program: 'admin',
        division: 'admin'
    });

    console.log('✅ Admin user created');
};

module.exports = seedAdmin;
