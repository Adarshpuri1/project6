//ejs
// import express from 'express'
// import path from 'path'

// const app=express()
// app.use(express.static('css'));
// app.use(express.static('images'));

// app.set('view engine','ejs')

// app.get('/',(req,resp)=>{
//     resp.render('home',{name:'Adarsh Puri',age:20,work:"Full stack web Devlopment"})
// })
// app.get('/login',(req,resp)=>{
//     resp.sendFile(path.resolve('view/','login.html'))
// })
// app.get('/submit',(req,resp)=>{
//     resp.sendFile(path.resolve('view/','submit.html'))
// })
// app.listen(3000,()=>{
//    console.log("Server running at http://localhost:3000")
// }
// )
//ejs



//Loops and condition and formdata show
// import express from 'express'


// const app=express()
// app.use(express.urlencoded({express:false}))
// app.set('view engine','ejs')
// app.get('/add-user',(req,resp)=>{
//     resp.render('addUser')
// })
// app.post('/submit-user',(req,resp)=>{
//     console.log(req.body);
//     resp.render('SubmitUser',req.body)
// })
// app.get('/users',(req,resp)=>{
//     const users=['adarsh','angel','khushi','raunak','aditi']
//     resp.render('users',{users:users})
// })
// app.listen(3000,()=>{
//    console.log("Server running at http://localhost:3000")
// }
// )
////Loops and condition


//MVC Architecture
// import express from 'express'
// import { Usercontroller } from './controller/usercontroller.js'

// const app=express()
// app.set('view engine','ejs')
// app.get('/user',Usercontroller)
// app.listen(3000,()=>{
//     console.log('Server running at http://localhost:3000')
// })


//MVC Architecture

