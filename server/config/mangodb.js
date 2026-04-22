import mongoose from "mongoose";

const connectDB = async () => {
    try {
        mongoose.connection.on('connected', () => console.log("database connected"));
        mongoose.connection.on('error', (err) => console.error("database connection error:", err));

        await mongoose.connect(`${process.env.MONGODB_URI}/mern-auth`);
    } catch (error) {
        console.error("Failed to connect to MongoDB:", error);
        process.exit(1);
    }
};

export default connectDB;