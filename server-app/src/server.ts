import express from "express";
// Use: To create a backend server and define API routes.
import dotenv from "dotenv";
// To read configuration values from a .env file.
import cors from "cors";
// Use: To control which origins can access your backend from a browser.
import connectDb from "./config/dbConfig.js";
import shortUrl from "./routes/shortUrl.js";
dotenv.config();
connectDb();

const port=Number(process.env.PORT) || 5001;
const app=express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));

const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
].filter((url): url is string => Boolean(url));

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));
// app.get("/",(req,res)=>{
//     res.send("Hello from the backend server!");
// })

app.use("/api/",shortUrl);

app.listen(port,()=>{
    console.log(`Server started successfully on port :${port}`);
})
