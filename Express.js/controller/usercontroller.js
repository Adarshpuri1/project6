import { Model } from "../model/userModel.js";

export function Usercontroller(req,resp){
    const user=Model();
    resp.render('user',{user:user})
}