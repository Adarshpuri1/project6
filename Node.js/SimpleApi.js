const http=require('http');
const userdata=[
    {
        name:'Adarsh Puri',
        age:20,
        email:'adarshpuri200@gmail.com'
    },
    {
        name:'Aadi',
        age:21,
        email:'aadi2010@gmail.com'
    },
    {
        name:'Raunak Puri',
        age:22,
        email:'raunakpuri200@gmail.com'
    }
]
http.createServer((req,resp)=>{
    resp.setHeader("Contect-Type","application/json");
    resp.write(JSON.stringify(userdata));
   resp.end();
}).listen(4800);