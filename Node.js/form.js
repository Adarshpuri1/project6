const http=require('http')
const fs=require('fs')
const queryString=require('querystring');
http.createServer((req,resp)=>{
    fs.readFile('html/form.html','utf-8',(err,data)=>{
        if(err){
            resp.setHeader('content-type','text/html')
            resp.write("<h1>Error occur</h1>");
            resp.end();
            return
        }
        else{
            if(req.url=='/'){
                resp.setHeader("content-type",'text/html');
                resp.write(data);
                resp.end();
            }
            else if(req.url=="/submit"){
                let databody=[];
                req.on('data',(chunk)=>{
                    databody.push(chunk);
                })
                req.on('end',()=>{
                    let rawdata=Buffer.concat(databody).toString();
                    let readableData=queryString.parse(rawdata);
                    let datastring="Name:"+readableData.name+"Email:"+readableData.email;

                    resp.setHeader('content-type','text/html');
                    fs.writeFileSync('text/'+readableData.name+'.txt',datastring);
                    resp.write(`
                        <h1>Data Submitted</h1>
                        <p><b>Name:</b> ${readableData.name}</p>
                        <p><b>Email:</b> ${readableData.email}</p>
                    `)
                    resp.end();
                })

                
            }
        }
    })
    
}).listen(5003)