
import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDb from "./config/db.js"
import studentRoutes from "../backend/routes/studentRoutes.js";


dotenv.config()


const app = express()


app.use (cors());
app.use (express.json())

connectDb()

app.use("/api/students",studentRoutes)

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});

//PORT = 5000