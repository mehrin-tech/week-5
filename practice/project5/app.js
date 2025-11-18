const express=require('express')
const app=express()
const path=require('path')
const port=3000

app.use(express.urlencoded({extended:true}))
app.set('view engine','ejs')
app.set('views',path.join(__dirname,'views'))
const books=[
    {id:1,name:"veenapoov"},
     {id:2,name:"veenapoov"},
      {id:3,name:"veenapoov"}
]


app.get('/add-book',(req,res)=>{
    res.render('form')
})
app.post('/form',(req,res)=>{
    const {title,author,year}=req.body
    
    books.push({id,title,author,year})
    res.redirect('/books')
})
app.get('/books',(req,res)=>{
    res.render('books',{books})
})

app.listen(port,()=>console.log(`http://localhost:${port}`))