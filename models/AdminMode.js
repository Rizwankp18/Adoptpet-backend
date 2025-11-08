
const mongoose=require("mongoose")


 const userSchema = new mongoose.Schema({

email:{
    type:String,
    required:true
},
password:{
    type:String,
    required:true
}

 })
 const admins = mongoose.model("admins",userSchema)
 module.exports =admins