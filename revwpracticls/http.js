const http=require('http')
const server=http.createServer((req,res)=>{
    res.setHeader('Content-Type','text/html')
    if(req.url==='/'){
        res.statusCode=200
        res.end('<h1>welcome to home page</h1>')
    }else if(req.url==='/about'){
        res.statusCode=200
        res.end("<h2>this is about page</h2>")
    }else if(req.url==='/contact'){
        res.statusCode=200
        res.end("<h1>contact page</h1>")
    }else{
        res.statusCode=404
        res.end('<h1>not found</h1>')
    }
})
server.listen(3000,()=>console.log('server is running on 3000'))