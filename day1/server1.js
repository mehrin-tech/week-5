const http=require('http')
const server=http.createServer((req,res)=>{
    res.writeHead(200,{'content-type':'text/plain',
        'Access-Control-Allow-Origin':'*',
    
    })
    if(req.url=='/'){
    res.end("hello everyone , welcome to my class")
    }else if(req.url=='/about'){
        res.end("About page")
    }else if(req.url=='/services'){
        res.end("Services page")
    }else if(req.url=='/Contact'){
        res.end("Contact page")
    }else{
        res.end("not found")
    }
})

server.listen(3000,()=>console.log("server is running on 3000 port"))
