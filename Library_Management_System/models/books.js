const mongoose=require('mongoose');
const bookSchema= new mongoose.Schema(
    {
title:{
    type:String,
    required:true
},
author:{
    type:String,
    required:true
},
category:{
    type:String,
    
    required:true
},
availability:{
    type:Boolean,
    default:true

},
createdAt:{
    type: Date,
    default: Date.now

}

    },{timestamps:true}
);

const books= mongoose.model('books', bookSchema);
module.exports=books;