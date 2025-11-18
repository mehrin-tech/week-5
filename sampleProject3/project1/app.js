const express=require('express')
const app=express()
const path=require('path')
const port=3001
const session=require('express-session')





app.use(express.urlencoded({extended:true}))
app.set('view engine','ejs')
app.set('views',path.join(__dirname,'views'))

app.use(session({
    secret:"your-secret-key",
    resave:false,
    saveUninitialized:false
}))
app.use((req, res, next) => {
  res.header('Cache-Control', 'no-cache, no-store, must-revalidate, private');
  res.header('Pragma', 'no-cache');
  res.header('Expires', '0');
  next();
});

const Username='admin'
const Password='1234'
const products=[]

function isAuthentication(req,res,next){
   if(req.session.isAuth){
    next()
   }else{
    res.redirect('/login')
   }
}
app.get('/login',(req,res)=>{
    res.render('login',{error:null})
})
app.post('/login',(req,res)=>{
    const {Username:username,Password:password}=req.body
    if(username===Username && password===Password){
        req.session.isAuth=true
        
        res.redirect('/products')

    }else{
        res.render('login',{error:'invalid credentials'})
    }
})
app.get('/products',isAuthentication,(req,res)=>{
    res.render('products',{products})
})
app.post('/products/add',isAuthentication,(req,res)=>{
    const {name,price}=req.body
    products.push({name,price})
    res.render('products',{products})
})
app.get('/products/:id',(req,res)=>{
    const id=parseInt(req.params.id)
    const product=products[id]
    if(product){
        res.render('product',{product})
    }else{
        res.status(404).send('not found')
    }
})
app.get('/logout',(req,res)=>{
    req.session.destroy(()=>{
        res.redirect('/login')
    })
})


app.listen(port,()=>console.log(`http://localhost:${port}`))