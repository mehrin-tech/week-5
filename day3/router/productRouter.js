const express=require('express')
const router=express.Router()

let products=[]

router.get('/',(req,res)=>{
    res.json(products)
})

router.get('/:id',(req,res)=>{
    const product=products.find(p=>p.id===req.params.id)
    if(!product) return res.status(404).send('product not found')
        res.json(product)
})

router.post('/',(req,res)=>{
    const newProduct={id:Date.now(),...req.body}
    products.push(newProduct)
    res.status(201).json(newProduct)
})

router.put('/:id',(req,res)=>{
    const index=products.findIndex(p=>p.id===req.params.id)
    if(index===-1)return res.status(404).send('not found')
        products[index]={...products[index],...req.body}
})

router.delete('/:id',(req,res)=>{
    products=products.filter(p=>p.id!==req.params.id)
    res.send('product deleted')
})
module.exports=router