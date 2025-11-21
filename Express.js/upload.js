import express from 'express'
import multer from 'multer'

const app=express()
const storage=multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,'upload')
    },
    filename:function(req,file,cb){
        cb(null,file.originalname)
    }
})
const upload=multer({storage})
app.get('/',(req,resp)=>{
    resp.send(
        `<form action='/upload' method='post' enctype='multipart/form-data'>
        <input type='file' name='myfile'/>
        <button>upload</button>
        </form>
        `
    )
})
app.post('/upload',upload.single('myfile'),(req,resp)=>{
    resp.send(
        {
            message:'fileUpload',
            info:req.file
        }
    )
})
app.listen(3000,()=>{
    console.log("Server running at http://localhost:3000")
})