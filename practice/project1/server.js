const express=require('express')
const app=express()
const path=require('path')
const port=3000


app.use(express.urlencoded({extended:true}))
app.set('view engine','ejs')
app.set('views',path.join(__dirname,'views'))

 const students = [
   { name: "Aisha", age: 18, class: "12A" },

  { name: "Zain", age: 17, class: "11B" },

  { name: "Riya", age: 16, class: "10C" },

  { name: "Aryan", age: 15, class: "9A" },

  { name: "Meera", age: 17, class: "11A" },

  { name: "Adil", age: 18, class: "12B" },

  { name: "Sara", age: 14, class: "8C" }
 ]

app.get('/register',(req,res)=>{
    res.render('register')
})
app.post('/register',(req,res)=>{
  
    const {id,name,age,className}=req.body
    
    students.push({id,name,age,className})
    res.redirect('/students')
})
app.get('/students',(req,res)=>{
  res.render('students',{students})
})
app.get('/students/:id',(req,res)=>{
const id=parseInt(req.params.id)
const student=students[id]

  if(student){
    res.render('student',{student})
  }else{
res.status(404).send('not found')
  }
  
})


app.listen(3000,()=>console.log(`http://localhost:${port}`))