const express=require('express')
const app=express()
const path=require('path')
const port=3000

app.use(express.urlencoded({extended:true}))
app.set('view engine','ejs')
app.set('views',path.join(__dirname,'views'))
const students = [

  {id:0, name: "Aisha", age: 18, class: "12A" },

  {id:1, name: "Zain", age: 17, class: "11B" },

  {id:2, name: "Riya", age: 16, class: "10C" },

  { id:3,name: "Aryan", age: 15, class: "9A" },

  {id:4, name: "Meera", age: 17, class: "11A" },

  { id:6,name: "Adil", age: 18, class: "12B" },

  {id:7, name: "Sara", age: 14, class: "8C" },

  {id:8, name: "Farhan", age: 16, class: "10A" },

  {id:9, name: "Neha", age: 15, class: "9B" },

  {id:10, name: "Karan", age: 14, class: "8A" }

];

app.get('/register',(req,res)=>{
    res.render('register')
})
app.post('/register',(req,res)=>{
    const {name,age,class:className}=req.body
    
    students.push({id,name,age,className})
    res.render('students',{students})
})
app.get('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.send("Student not found");
  }

  res.render('student', { student, id });
});

app.listen(port,()=>console.log(`http://localhost:${port}`))