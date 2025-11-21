const http=require('http');
const val="Yes you are write Adarsh Puri";
http.createServer((req,resp)=>{
    resp.setHeader('content-type','text/html');
    resp.write(`
        <html>
        <head>
        </head>
        <body>
        <h1>Hey i will become Billioner</h1>
        <img src="https://wallpaperaccess.com/full/333537.jpg" height="200px"/>
        <h2>`+val+` </h2>
        </body>
        </html>`)
    resp.end();
}).listen(5000);