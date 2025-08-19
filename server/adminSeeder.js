const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User'); // adjust path if needed

dotenv.config();

// MongoDB connection
const connectDB = async () => {
	try {
		await mongoose.connect('mongodb://localhost:27017/Movie', {
			useNewUrlParser: true,
			useUnifiedTopology: true,
		});
		console.log('MongoDB connected');
	} catch (err) {
		console.error(err);
		process.exit(1);
	}
};

const seedAdmin = async () => {
	await connectDB();

	try {
		const existingAdmin = await User.findOne({ email: 'admin@example.com' });

		if (existingAdmin) {
			console.log('Admin user already exists');
		} else {
			const admin = await User.create({
				username: 'admin',
				email: 'admin@example.com',
				password: 'Admin@123', // ensure it's strong; hashed in pre-save hook
				role: 'admin'
			});
			console.log('Admin user created:', admin.email);
		}
	} catch (err) {
		console.error('Error seeding admin user:', err);
	} finally {
		mongoose.connection.close();
	}
};

seedAdmin();
