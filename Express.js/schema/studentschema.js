import mongoose from "mongoose";
 const studentschema=mongoose.Schema({
    name:String,
    email:String,
    age:Number,
 })
 export default studentschema;