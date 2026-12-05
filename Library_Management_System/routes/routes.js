const express=require("express");
const router=express.Router();
const Book= require('../models/books.js');


//1.post/api/book
router.post("/books",async(req,res)=>{
try{

    const {title,author, category}= req.body;
    if(!title || !author || !category){
        return res.status(400).json({
            message: "required filled cannot be empty"
        });
    }

    const book=new Book({
        title,
        author,
        category
    });

    await book.save();

    return res.status(201).json({
        message: "book stored successfully",
        book
    });

}

 catch(error){
    return res.status(500).json({
        message: "Server error",
        error: error.message
    })
}


});

//2.get books

router.get("/books",async(req,res)=>{

    try{
    const page= Math.max(1,req.query.page || 1)
    const limit = Math.max(1,req.query.limit || 5);

    const skip= (page-1)*limit;



    const book= await Book.find().skip(skip).limit(limit);
    const total= await Book.countDocuments();

    const total_page= Math.ceil(total/limit);

    res.status(200).json({
       total_Books: total,
       total_pages: total_page,
        book
    });
    
    }

    catch(error){
      res.status(500),json({
        message: "server error",
        error: error.message
      })
    }

});

//update 

router.patch("/books/:id",async(req,res)=>{

    try{
      const {availability} = req.body;

      if(typeof availability !== "boolean"){
        res.status(400).json({
            message:  "type of availability must be true or false"
        });
      }

      const book= await Book.findByIdAndUpdate(
        req.params.id,
        {availability},
        {new:true,  runValidators: true}
      );


       if(!book){
        return res.status(404).json({
           message: "book not found"
        });
       }


       return res.status(200).json({
        message: "book updated successfully",
        book
       });

    }
    catch(error){
        if(error.name === "CastError"){
            return res.status(400).json({
                message: "invalid Book ID",
            })
        }
        
       return  res.status(500).json({
            messsage: "server error",
            error: error.message
        })

    }
});
module.exports = router;