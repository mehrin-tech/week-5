const express=require('express')
const app=express()
const port=3000

app.set('view engine','ejs')

app.get('/profile',(req,res)=>{
    const user={
        name:"mehrin",
        age:22,
        location:"pattambi"
    }
    res.render('profile',{user})
})
app.listen(port,()=>console.log(`server is running on http://localhost:${port}`))