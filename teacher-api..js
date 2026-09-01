const express= require('express');

// loads  express library in a constant variable named express  and the second line use a builtin  middleware  that 
// lets us to use req.body by put  request in it if request has api or json data that it parse it and put it in the req.body 
const app=express();
app.use(express.json());

const teachers=[
    {   
        id:1,
        name:"peter",
        age:33,
        dept:"cse"
    },
     {
        id:2,
        name:"adam",
        age:33,
        dept:"cs"
    },
     {  
        id:3,
        name:"lean",
        age:35,
        dept:"csit"
    },
     {  id:4,
        name:"harry",
        age:34,
        dept:"csai"
    }
]

app.get('/teachers/:id',(req,res)=>{
    const id=parseInt(req.params.id);
    const teacher=teachers.find(teacher=>teacher.id===id);
    if(!teacher){
        res.status(404).json({
            message:" Not found this teacher",
        })
    }
    res.status(201).json({
        message: "successfully found",
        teacher: teacher
    })
     res.json(teacher);

    }
)


app.post('/teachers',(req,res)=>{
    const index=teachers.length +1;
    const teacher={
        id: index,
        name:req.body.name,
        dept:req.body.name,
        age:req.body.age
    }

    teachers.push(teacher);
    res.status(201).json({
        message:"successfully added a new teacher",
        teacher: teacher
    })

})

app.delete('/teachers',(req,res)=>{
    const index=teachers.findIndex(teacher=>teacher.name.toLowerCase()===req.body.name.toLowerCase());
    if(index==-1){
        return  res.status(404).json({
            message: "not found"
        })
    }
    teachers.splice(index,1);
    res.status(201).json({
        message:"successfully deleted ",
        teacher: teachers
    })

})

app.put('/teachers/:id',(req,res)=>{
    const teacher= teachers.find(teacher=>teacher.id===parseInt(req.params.id));
    const before=teachers
    teacher.name=req.body.name,
    teacher.age=req.body.age,
    teacher.dept=req.body.dept

    res.status(201).json({
        before: before,
        after: teachers
    })
})


app.patch('/teachers/:id',(req,res)=>{
    const teacher= teachers.find(teacher=>teacher.id===parseInt(req.params.id));
    

    if(req.body.name !==undefined){
    teacher.name=req.body.name
    }
    if(req.body.age !==undefined){
    teacher.age=req.body.age
    }
    if(req.body.dept !==undefined){
    teacher.dept=req.body.dept
    }

    res.status(201).json({
        
        after: teachers
    })
})


app.get('/teachers/',(req,res)=>{
    const name= req.query.name;
    const age=req.query.age;
    const teacher= teachers.filter(teacher=>{
       const mname=name? teacher.name.toLowerCase()==name.toLowerCase():true
       const mage=age?teacher.age==parseInt(age):true
        return mname &&mage;
    })

    if(teacher.length ==0){
         return res.status(404).json({
            message: "teacher not found"
        })}
    
    res.status(200).json({
        message:"teacher is found",
        teacher: teacher
    })
})

app.listen(3000,()=>{
    console.log("server started...");
});