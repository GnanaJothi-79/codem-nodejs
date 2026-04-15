const express=require('express');
const app=express();
const PORT=3000;
app.use(express.json());
let students=[
    {id:1,name:"Sai",course:"CSE",age:21},
    {id:2,name:"Arun",course:"ECE",age:22},
    {id:3,name:"Priya",course:"IT",age:20},
    {id:4,name:"Kiran",course:"EEE",age:23},
    {id:5,name:"Meena",course:"CSE",age:21}
];
app.use('/students',(req,res,next)=>{
    console.log(`Student API hit: ${req.method} ${req.url}`);
    next();
});
const isValidStudent=(student)=>{
    return (
        student.id &&
        student.name &&
        student.course &&
        student.age
    );
};
app.get('/students',(req,res)=>{
    res.status(200).json(students);
});
app.get('/students/count',(req,res)=>{
    res.status(200).json({
        count: students.length
    });
});
app.get('/students/names',(req,res)=>{
    const names=students.map(s=>s.name);
    res.status(200).json(names);
});
app.post('/students',(req,res)=>{
    const newStudent=req.body;
    if(!isValidStudent(newStudent)){
        return res.status(400).json({
            error:"Invalid student data"
        });
    }
    students.push(newStudent);
    res.status(201).json({
        message:"Student added successfully",
        student:newStudent
    });
});
app.use((req,res)=>{
    res.status(404).json({
        error:"Route not found"
    });
});
app.listen(PORT,()=>{
    console.log(`Server running`);
});