const http=require('http');
const fs=require('fs');

http.createServer((req,resp)=>{
    fs.readFile('html/web.html','utf-8',((err,data)=>{
        if(err){
            resp.setHeader("content-type",'text/html');
            resp.write("<h2>Path is not defined</h2>")
            resp.end();
            return
        }
        resp.setHeader('content-type','text/html');
        resp.write(data);
        resp.end();
    }))

}).listen(5001)