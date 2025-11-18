const express=require('express')
const app=express()
const path=require('path')
const port=3000

app.set('view engine','ejs')
app.set('views',path.join(__dirname,'views'))
 app.use(express.urlencoded({extended:true}))
const products=[
    {id:1,name:"mehrin",age:22},
    {id:2,name:"hiba",age:23},
    {id:3,name:"marsi",age:24},
    {id:4,name:"shanu",age:25}
]
app.get('/add-products',(req,res)=>{
    res.render('form')
})
app.post('/form',(req,res)=>{
    const {name,price,category}=req.body
    const id=products.length+1
    products.push({id,name,price,category})
    res.redirect('/products')

})
app.get('/products',(req,res)=>{
    res.render('products',{products})
})
app.get('/products/:id',(req,res)=>{
    const id=parseInt(req.params.id)
    const product=products.find((pdt)=>pdt.id===id)
    if(!product){
        return res.send('not found')
    }
    return res.render('product',{product})
})


app.listen(port,()=>console.log(`http://localhost:${port}`))