import dotenv from "dotenv";
import connectDB from "./db/index.js";

dotenv.config({
    path: "./.env"
});

connectDB()
.then(() => {
    app.listen(process.env.PORT||8000, () => {
        console.log(`Server is running on port ${process.env.PORT||8000}`);
    });
})
.catch(err => {
    console.log("Error connecting to the database:", err);
})











/*
import express from "express";

const app = express();

(async ()=>{
    try{
     mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
     app.on("error", (err) => {
        console.error(err);
        throw err;
     });

     app.listen(process.env.PORT, () => {
        console.log(`Server is running on port ${process.env.PORT}`);
     });

    }catch(err){
        console.error(err);
        throw err;
    }
})()
    */