const express=require('express')
const router=express.Router()

let users=[]

//get all users
router.get('/',(req,res)=>{
    res.json(users)
})
//get  single user by id

router.get('/:id',(req,res)=>{
    const user=users.find(u=>u.id===req.params.id)
    if(user){
        res.json(user)
    }else{
        res.status(404).send("Not found")
    }
})
//post create user

router.post('/',(req,res)=>{
    const newUser={id:Date.now(),...req.body}
    users.push(newUser)
    res.status(201).json(newUser)
})
//put update user

router.put('/:id',(req,res)=>{
    const index=users.findIndex(u=>u.id===req.params.id)
    if(index===-1) return res.status(404).send("not found")
        users[index]={...users[index],...req.body}
    res.json(users[index])
})

//delete user

router.delete('/:id',(req,res)=>{
    users=users.filter(u=>u.id!==req.params.id)
    res.send('user deleted')
})

module.exports=router