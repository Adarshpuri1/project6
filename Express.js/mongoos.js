import mongoose from "mongoose";
import express from "express"
import studentmodel from "./model/studentmodel.js";

const app=express()
await mongoose.connect('mongodb://localhost:27017/school').then(()=>{
    console.log("____conncted_____")
})
app.use(express.urlencoded({extended:false}))
app.get('/',async(req,resp)=>{
    const result=await studentmodel.find()
    resp.send({result})
})
app.post('/save',async(req,resp)=>{
   const studentData= await studentmodel.create(req.body)
    resp.send({
        message:"Data stored",
        success:true,
        storedInfo:studentData
    })
})
app.listen(3000,()=>{
    console.log('Server running at http://localhost:3000')
})



// async function dbconnection(){
//     await mongoose.connect('mongodb://localhost:27017/school')
//     const schema=mongoose.Schema({
//         name:String,
//         age:Number,
//         email:String,
//     })
//     const model=mongoose.model('students',schema)
//     const result= await model.find();
//     console.log(result)
// }

// dbconnection();
