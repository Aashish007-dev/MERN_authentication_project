import express from "express";
import cors from "cors";
import "dotenv/config";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";

const app = express();
const port = process.env.PORT || 3000;
await connectDB();

const allowOrigin = process.env.FRONTEND_URL;

app.use(express.json());
app.use(cookieParser());    
app.use(cors({origin: allowOrigin,credentials: true}));


// API-Endpoints
app.get("/", (req, res) => {
    res.send("Hello World!");
});
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);


app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});