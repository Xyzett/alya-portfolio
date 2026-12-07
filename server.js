// Server lokal untuk development chatbot.
// Di Vercel, api/chat.js dijalankan langsung sebagai serverless function,
// jadi file ini hanya dipakai di komputer sendiri (npm run server).
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import chatHandler from "./api/chat.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Pakai handler yang sama dengan production, jadi prompt-nya selalu sinkron
app.post("/api/chat", chatHandler);

app.listen(3000, () => {
    console.log("Server berjalan di port 3000");
});
