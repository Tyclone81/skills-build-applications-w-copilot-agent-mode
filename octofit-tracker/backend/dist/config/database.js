import mongoose from 'mongoose';
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
export default async function connectDB() {
    try {
        const db = await mongoose.connect(connectionString);
        console.log('Connected to octofit_db');
        return db;
    }
    catch (error) {
        console.error('Error connecting to octofit_db:', error);
        process.exit(1);
    }
}
mongoose.connection.on('error', console.error.bind(console, 'connection error:'));
