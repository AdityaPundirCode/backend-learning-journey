const express=require("express");
const app=express();
app.use(express.json());

const dotenv=require("dotenv");
dotenv.config();

const connectDB= require('./config/db.js');
connectDB();


const port=process.env.PORT || 3000;


const router=require("./routes/routes.js");
app.use("/api",router);

// HOME Page
app.get("/",(req,res)=>{
     res.status(200).json({
        message: "Library book management system is running "
     });
})

app.listen(port,()=>{
    console.log("app is runnning on port: ", port);
});