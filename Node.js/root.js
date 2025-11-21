const http=require('http');
const User=require('./userform');
const Userdata=require('./userdatasubmit');
http.createServer((req,resp)=>{

    if(req.url=="/"){
        resp.setHeader('content-type','text/html');
    User(req,resp);
    resp.end();
    }
    else if(req.url=='/submit'){
        resp.setHeader("content-type","text/html");
            Userdata(req,resp);
        
    }
    


}).listen(5004)