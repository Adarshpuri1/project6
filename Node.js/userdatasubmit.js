const queryString=require('querystring');
function Userdata(req,resp){
    let data=[];
    req.on('data',(chunk)=>{
        data.push(chunk);
    })
    req.on('end',()=>{
        let rawdata=Buffer.concat(data).toString();
        let dataString=queryString.parse(rawdata);
        resp.setHeader("content-type","text/html");
        resp.write(`
            <h1>Data Submit...</h1>
            <p>Name:${dataString.name}</p>
            <p>Email:${dataString.email}</p>
            `);
            resp.end();
    })
 
}
module.exports=Userdata;