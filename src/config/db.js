import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        const dbURI = process.env.MONGODB_URI;
        await mongoose.connect(dbURI)
        console.log("Conectado a la base de datos MONGODB");
    } catch (e) {
        console.log("Error al conectar a la base de datos", e);
        process.exit(1);
    }
}