const express=require('express')
const app=express()
const path=require('path')
const port=3000

app.set('view engine','ejs')
app.set('views',path.join(__dirname,'views'))
app.use(express.urlencoded({extended:true}))
const movies=[]
app.get('/movies',(req,res)=>{
    res.render('form')
})
app.post('/list',(req,res)=>{
   const {title,director,year}=req.body
   movies.push({title,director,year})
   res.redirect('/list')
})
app.get('/list',(req,res)=>{
    res.render('list',{movies})
})
app.get('/',(req,res)=>{
    res.redirect('/movies')
})
app.get('/')


app.listen(port,()=>console.log(`http://localhost:${port}`))