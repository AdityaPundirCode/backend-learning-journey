const mongoose=require('mongoose');
const dotenv=require('dotenv');
const connectDB=async()=>{
try{
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database connected successfully");

}
catch(error){
    console.log("Cannot connect ", error.message );
}

};
module.exports = connectDB;