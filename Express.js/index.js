// // const express=require('express');
// import express from 'express'
// import { home } from './import/home.js';
// import { about } from './import/about.js';
// const app=express();
// app.get('/',(req,resp)=>{
//     resp.send(home())
// });
// app.get("/about",(req,resp)=>{
//     resp.send(about())
// });
// app.listen(1000); 


// form Page
// import express from 'express';
// import { home } from './form/home.js';
// import { login } from './form/login.js';
// import { submit } from './form/submit.js';
// const app=express();
// app.get('/',(req,resp)=>{
//     resp.send(home());
// });
// app.get('/login',(req,resp)=>{
//     resp.send(login());
// });
// app.post("/submit",(req,resp)=>{
//     resp.send(submit());
// });
// app.listen(1000);
// form Page

//Rerander Html file
// import express from "express";
// import path from 'path';
//  const app=express();
//  const port=3000;
//  const publicpath=path.resolve('css');
//  app.use(express.static(publicpath));
//  app.get("/",(req,resp)=>{

//     resp.sendFile(path.resolve('view','home.html'));
//  })
//  app.get("/login",(req,resp)=>{
    
//     resp.sendFile(path.resolve('view','login.html'));
//  })
//  app.post('/submit',(req,resp)=>{
//     resp.sendFile(path.resolve('view','submit.html'));
//  })
//  app.listen(port,()=>{
//    console.log('Server running at http://localhost:3000')
//  });

//Rerander Html file

//Middleware
// import express from 'express'
// const app=express();
// const port=3000;
//middleware
// app.use((req,resp,next)=>{
//    console.log(req.url);
//    next();
// })

//age check with middleware
// app.use((req,resp,next)=>{
//    if(!req.query.age || req.query.age<18){
//       resp.send("Alert ! You can not access this page");
//    }
//    else{
//       next();
//    }
// })

//IP block middleware
// app.use((req,resp,next)=>{
//    const ip=req.socket.remoteAddress
//    console.log(ip);
//    if(ip.includes('10.151.53.179')){
//       resp.send("Alert ! You can not access this page")
//    }
//    else{
//       next()
//    }
// })

//express.static()
// import path from 'path'
// app.use(express.static('css'));
// app.use(express.static('images'));
// //express.static()

// app.get('/',(req,resp)=>{
//    resp.sendFile(path.resolve('view/','home.html'));
// })
// app.get('/users',(req,resp)=>{
//    resp.send("this is my Users page");
// })
// app.get('/service',(req,resp)=>{
//    resp.send1("this is my Service page");
// })
// app.use((error,req,resp,next)=>{
//    resp.status(error.status || 500).sendFile(path.resolve('view/','404.html'))
// })


//Built-In Middleware
// app.use(express.urlencoded({extended:false}))

// app.get('/login',(req,resp)=>{
//    resp.send(`
//       <form action="/submit" method="post">
//       <input type="text" placeholder="Enter Your name" name="name"/>
//       <input type="password" placeholder="Enter Your password" name="password"/>
//       <button>Login</button>
//       </form>
//       `)
// })
// app.post('/submit',(req,resp)=>{
//    console.log("user login details  : ",req.body);
//    // resp.json({
//    //    message:"User details received successfully",
//    //    data:req.body
//    // })
//    resp.send(`<h1><b>Name: ${req.body.name}</h1>
//       <h1><b>password:  ${req.body.password}</h1>`)
  
// })
// app.listen(port,()=>{
//    console.log('Server running at http://localhost:3000')
// })




