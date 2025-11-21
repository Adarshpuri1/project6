function User(req,resp){
    resp.write(
        `<form action="/submit" method="Post">
        <input type="text"  name="name" placeholder="Enter your name"/>
        <input type="email"  name="email" placeholder="Enter your email"/>
        <button>submit</button> 
    </form>
        `
    )


}
module.exports=User;