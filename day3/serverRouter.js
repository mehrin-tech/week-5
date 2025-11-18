const express=require('express')
const app=express()
const cors=require('cors')

const userRouter=require('./router/userRouter')
const productRouter=require('./router/productRouter')

app.use(express.json())
app.use(cors())

app.use('/users',userRouter)
app.use('/products',productRouter)

app.listen(3000,()=>console.log("server is running on 3000 port"))