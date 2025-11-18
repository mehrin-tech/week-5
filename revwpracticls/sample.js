const express=require('express')
const app=express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.get('/users',(req,res)=>{
   // res.send('get:List of users')
//    res.json({name:"mehrin"})
})

// app.get('/users',(req,res)=>{
//     res.send(`
//         <form action="/users" method="POST">
//         <input type="text" name="name" placeholder="name">
//         <button type="submit">submit</button
//         </form>`)
// })
app.post('/users',(req,res)=>{
    const {name}=req.body
    res.send(`post:new user created - ${name}`)
    // res.redirect('/users')
})
app.listen(3001,()=>console.log("server is running on port 3001"))