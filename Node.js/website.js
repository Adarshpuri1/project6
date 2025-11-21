const http=require('http');
const fs=require('fs');
http.createServer((req,resp)=>{
    if(req.url=="/"){
        fs.readFile("html/home.html","utf-8",(err,data)=>{
        if(err){
            resp.setHeader("Content-type","text/plain");
            resp.end("error");
            return false
        }
        resp.write(data);
        resp.end();
    })
    }
    //=============ROUTES
    else if(req.url=='/about'){
        fs.readFile("html/about.html","utf-8",(err,data)=>{   
        if(err){
            resp.setHeader("Content-type","text/plain");
            resp.end("error");
            return false
        }
        resp.setHeader('content-type','text/html');
        resp.write(data);
        resp.end();
    })
    }
    else if(req.url=='/contect'){
        fs.readFile("html/contect.html","utf-8",(err,data)=>{
        if(err){
            resp.setHeader("Content-type","text/plain");
            resp.end("error");
            return false
        }
        resp.setHeader('content-type','text/html');
        resp.write(data);
        resp.end();
    })
    }
    else if(req.url=='/service'){
        fs.readFile("html/service.html","utf-8",(err,data)=>{
        if(err){
            resp.setHeader("Content-type","text/plain");
            resp.end("error");
            return false
        }
        resp.setHeader('content-type','text/html');
        resp.write(data);
        resp.end();
    })
    }
    //=============ROUTES
    else if(req.url=='/style.css'){
        fs.readFile("html/style.css","utf-8",(err,data)=>{
        if(err){
            resp.setHeader("Content-type","text/plain");
            resp.end("error");
            return false
        }
        resp.setHeader('content-type','text/css');
        resp.write(data);
        resp.end();
    })
    }
    
    
}).listen(6003);