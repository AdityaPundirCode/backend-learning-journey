const express = require('express') // import express from "express" - type:module
const app = express()

app.use(express.json())

// CREATING MIDDLEWARE
app.use((req, res, next) => {
    console.log("Server is running");
    next();
})

const PORT = 8000;

let students = [
    {
        id: 1,
        name: "John",
        age: 21,
    },
    {
        id: 2,
        name: "Peter",
        age: 22,
    }
]


// GET: Reading all students
app.get('/students', (req, res) => {

    res.json(students); // Sending the response in JSON format
})


// GET: Reading data on the basis of filters
app.get('/search', (req, res) => {
    const name = req.query.name
    const age = req.query.age;

    const stud = students.filter(
        s => s.name.toLowerCase() == name.toLowerCase() && s.age == parseInt(age)
    );

    res.json(stud);
})


// Methods with req are: req.params, req.body, req.query
// Methods with res are: res.end, res.status, res.send, res.json


// GET: Reading a student by ID
app.get('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id)

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        })
    }

    res.json(student);
})


// POST: Creating a new student
app.post('/students', (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        age: req.body.age
    }

    students.push(newStudent);

    res.status(201).json({
        message: "Student created",
        student: newStudent
    })
})


// DELETE: Deleting a student by ID
app.delete('/students/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const index = students.findIndex(student => student.id === id);

    if (index == -1) {
        return res.status(404).json({
            message: "No record found"
        })
    }

    students.splice(index, 1);

    res.status(200).json({
        message: "Student deleted successfully",
        student: students
    })
})


// PUT: Updating the complete student data
app.put('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const stud = students.find(student => student.id === id);

    if (!stud) {
        return res.status(404).json({
            message: "Not found"
        })
    }

    stud.name = req.body.name;
    stud.age = req.body.age;

    res.json(stud);
})


// PATCH: Updating specific student fields
app.patch('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const stud = students.find(student => student.id === id);

    if (!stud) {
        return res.status(404).json({
            message: "Not found"
        })
    }

    if (req.body.name !== undefined)
        stud.name = req.body.name;

    if (req.body.age !== undefined)
        stud.age = req.body.age;

    res.json(stud);
})


app.listen(PORT, () => console.log("Server started.."));