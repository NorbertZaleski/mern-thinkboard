import mongoose from "mongoose"

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MondoDB connected");
    } catch (error) {
        console.log("Error connecting to mongoDB", error);
        process.exit(1); //1 - exit with failure
    }
};