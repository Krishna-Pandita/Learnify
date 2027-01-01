import express from "express";
import dotenv from "dotenv";
import connectDB from "./db/database.js";
import userRoutes from "./routes/userRoute.js";

dotenv.config();

connectDB();

const app = express();

app.use(express.json());
app.use("/api/v1/users", userRoutes);

app.get("/", (req, res) => {
    res.send("Server is running");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

