import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
dotenv.config();

const app = express();
app.use(cors({
    origin: [
        "http://localhost:5173", 
        "https://hilarious-sprinkles-e72cb0.netlify.app/"
    ]
}));

app.use(express.json());

app.use('/api/notes', notesRoutes);


const PORT = process.env.PORT || 3001;

connectDB()
.then(() => {
    app.listen(PORT, () => {
        console.log(`Servidor levantado en http://localhost:${PORT}`);
    })
})