import mongoose from "mongoose";



export async function ConnectDb() {
    try {
        const dbconection = await mongoose.connect(process.env.MONGO_URL as string);
        console.log('Mongodb is Connected To', dbconection.connection.host);
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
    }
    
}