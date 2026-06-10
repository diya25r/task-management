require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const app=express();
const authRoutes=require("./routes/auth.routes");
const taskRoutes=require("./routes/task.routes");


app.use(express.json());
app.use("/api/auth",authRoutes);
app.use("/api/tasks",taskRoutes);

mongoose
    .connect(process.env.MONGODB_URI)
    .then(()=>{
    console.log("MongoDB connected")})
    .catch((err)=>{
        console.log(err)
    });

app.get("/",(req,res)=>{
    res.send("API running");
});
app.listen(5000,()=>{
    console.log("Server running")
});