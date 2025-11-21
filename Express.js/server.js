// // import express from 'express'
// // const app=express()
// // app.get('/',(req,resp)=>{
// //     const users=['adarsh','abhihek','rana','raghuvir','rani']
// //     let data=``
// //     for(let i=0; i<users.length; i++){
// //         data+=`<li><a href=/user/${users[i]}>${users[i]}</a></li>`
// //     }
// //     resp.send(data)
// // })
// // app.get('/user/:name',(req,resp)=>{
// //     const username=req.params.name;
// //     resp.send(`this is ${username} Profile page`)
// // })
// // app.listen(3000,()=>{
// //     console.log("Server running at http://localhost:3000")
// // })


// import express from 'express'
// import userData from './users.json' with {type:'json'}
// const app=express()
// app.get('/',(req,resp)=>{
//     console.log(userData)
//     resp.send(userData)
// })
// app.get('/user/:id',(req,resp)=>{
//     const id=req.params.id;
//     let filterData=userData.filter((user)=>user.id==id)
//     resp.send(filterData)
// })
// app.get('/username/:name',(req,resp)=>{
//     const name=req.params.name
//     console.log(name)
//     let filterdata=userData.filter((user)=>user.name.toLowerCase()==name.toLowerCase())
//     resp.send(filterdata)
// })
// app.listen(3000,()=>{
//     console.log("Server running at http://localhost:3000")
// })
// import express from 'express'
// import { MongoClient } from 'mongodb'

// const dbname="school"
// const url="mongodb://localhost:27017"
// const client=new MongoClient(url)
// async function dbconnection(){
//     await client.connect()
//     const db= client.db(dbname);
//     const collection=db.collection('students')
//     const result=await collection.find().toArray()
//     console.log(result)
//     return result

// }
// dbconnection()
// const app=express()
// app.get('/',async(req,resp)=>{
//     const data=await dbconnection()
//     resp.send(data)
// })
// app.listen(3000,()=>{
//     console.log("Server running at http://localhost:3000")
// })

//database connection

// import express from 'express'
// import { MongoClient } from 'mongodb'

// const dbname="school"
// const url="mongodb://localhost:27017"
// const client=new MongoClient(url)
// const app=express()
// app.set('view engine','ejs')
// app.use(express.urlencoded({extended:true}));
// // app.get('/',async(req,resp)=>{
// //     await client.connect()
// //     const db=client.db(dbname)
// //     const collection=db.collection('students')
// //     const result=await collection.find().toArray()
// //     console.log(result)

// //     resp.render('student',{result})
// // })
// app.get('/add',(req,resp)=>{
//     resp.send(
//         `
//         <form action="/submit" method="POST">
//         <input type="text" name="name" placeholder="Enter Your name"/>
//         <br/><br/>
//         <input type="text" name="email" placeholder="Enter Your email"/>
//         <br/><br/>
//          <input type="text" name="age" placeholder="Enter Your age"/>
//          <br/><br/>
//         <button>Submit</button>
//     </form>
        
//         `
//     )
// })
// app.post('/submit',async(req,resp)=>{
//     console.log(req.body);
//     // await client.connect()
//     // const db=client.db(dbname)
//     // const collection=db.collection('students')
//     // const result=await collection.find().toArray()
//     // console.log(result)

//     resp.send('Data submit')
// })
// app.listen(3000,()=>{
//     console.log("Server running at http://localhost:3000")
// })



//form data show and api data show

// import express from 'express';
// import { MongoClient } from 'mongodb';

// const dbname = "school";
// const url = "mongodb://localhost:27017";
// const client = new MongoClient(url);
// const app = express();

// app.set('view engine', 'ejs');
// app.use(express.urlencoded({ extended: true }));
// app.use(express.json())

// app.get('/add', (req, resp) => {
//   resp.render('addstudent');
// });

// app.post('/submit', async (req, resp) => {
//   console.log(req.body);
//   await client.connect()
//   const db=client.db(dbname)
//   const collection=db.collection('students')
//   const result= await collection.insertOne(req.body)
//   console.log(result)
//   resp.send('Data submitted');
// });

// app.post('/data-api',async(req,resp)=>{
//   console.log(req.body)
//   const{name,email,age}=req.body;
//   if(!name || !email || !age){
//     resp.send({message:"opration failed",success:false})
//     return false
//   }
//   await client.connect()
//   const db=client.db(dbname)
//   const collection=db.collection('students')
//   const result= await collection.insertOne(req.body)
//   resp.send({message:"data stored",success:true,result:result});
// });

// app.listen(3000, () => {
//   console.log("Server running at http://localhost:3000");
// });

//data delete from database
import express from 'express'
import { MongoClient, ObjectId } from 'mongodb'

const dbname='school'
const url="mongodb://localhost:27017"
const client=new MongoClient(url)
const app=express()
app.use(express.urlencoded ({extended:true}))
app.set('view engine','ejs')
app.get('/',(req,resp)=>{
  resp.send(`
    <h1>this is home page</h1>
    <a href="/delete">data</a>
    `)
})
//add data form
 app.get('/add', (req, resp) => {
  resp.render('addstudent');
});
//add data
app.post('/submit', async (req, resp) => {
  console.log(req.body);
  await client.connect()
  const db=client.db(dbname)
  const collection=db.collection('students')
  const result= await collection.insertOne(req.body)
  console.log(result)
  resp.send('Data submitted');
});
//for display
app.get('/ui',async(req,resp)=>{
  await client.connect()
  const db=client.db(dbname)
  const collection=db.collection('students')
  const result=await collection.find().toArray();
  console.log(result)
  resp.render('student',{result:result})
  

})
//for delete
app.delete('/delete/:id',async(req,resp)=>{
  console.log(req.params.id)
  await client.connect()
  const db = client.db(dbname)
  const collection=db.collection('students')
  const result=await collection.deleteOne({_id:new ObjectId(req.params.id)})
  if(result){
    resp.send({message:"student data deleted"})
    return true
  }
  resp.send({message:"Student data is not submit",success:false})
  
})
//delete button add
app.get('/ui/delete/:id',async(req,resp)=>{
  console.log(req.params.id)
  await client.connect()
  const db = client.db(dbname)
  const collection=db.collection('students')
  const result=await collection.deleteOne({_id:new ObjectId(req.params.id)})
  if(result){
    resp.send('Student recoded deleted')

  }
  resp.send('Student not recoded deleted')
  resp.send({message:"Student data is not submit",success:false})
  
})
//update and fill the form whoes data already exits
app.get('/ui/student/:id',async(req,resp)=>{
  const id=req.params.id;
  await client.connect();
  const db=client.db(dbname)
  const collection=db.collection('students')
  const result=await collection.findOne({_id: new ObjectId(req.params.id)})
  resp.render('updatestudent',{result});
})
//udate data
app.post('/ui/student/update/:id',async(req,resp)=>{
  const id=req.params.id;
  await client.connect();
  const db=client.db(dbname);
  const collection= db.collection('students');
  const updatedata={
    name:req.body.name,
    email:req.body.email,
    age:req.body.age
  };
  const result= await collection.updateOne(
    {_id:new ObjectId(id)},
    {$set: updatedata}
  )
  if (result.modifiedCount > 0) {
    resp.send('✅ Student data updated successfully!');
  } else {
    resp.send('⚠️ No data updated (maybe same values)');
  }

})
app.listen(3000,()=>{
  console.log("Server running at http://localhost:3000");

})

