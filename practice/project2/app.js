const express=require('express')
const app=express()
const path=require('path')
const port=3000

app.set('view engine','ejs')
app.set('views',path.join(__dirname,'views'))
app.use(express.urlencoded({extended:true}))

const books=[]

app.get('/book/new',(req,res)=>{
    res.render('form')
})
app.post('/book',(req,res)=>{
    const {title,author,year}=req.body
    books.push({title,author,year})
    res.redirect('/book')
})
app.get('/book',(req,res)=>{
    res.render('book',{books})
})

app.listen(port,()=>console.log(` server is ruuning on http://localhost:${port}`))