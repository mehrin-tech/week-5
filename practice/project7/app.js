const express=require('express')
const app=express()
const path=require('path')
const port=3000
const session=require('express-session')


app.use(express.urlencoded({extended:true}))
app.set('view engine','ejs')
app.set('views',path.join(__dirname,'views'))

app.use(session({
    secret:"your-secret-key",
    resave:false,
    saveUninitialized:false
}))
const users = [
  { username: "reader1", password: "read123" },
  { username: "booklover", password: "shelfie" },
];

const books = [
  {
    title: "Atomic Habits",
    author: "James Clear",
    description: "Build good habits, break bad ones.",
    reviews: [{ reviewer: "reader1", text: "Life-changing!" }]
  },
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    description: "Guide to writing better code.",
    reviews: []
  }
];



app.get('/form-book',(req,res)=>{
    res.render('form-book',{error:null})
})
app.post('/form',(req,res)=>{
  const {title,author,description}=req.body
  books.push({title,author,description})
  res.redirect('/books')
})
app.listen(port,()=>console.log(`http://localhost:${port}`))