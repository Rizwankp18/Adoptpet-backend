const mongoose=require("mongoose")



const petSchema = new mongoose.Schema({

petName:{
    type:String,
    required:true
},
breed:{
    type:String,
    required:true
},
age:{
    type:Number,
    required:true
},
Vaccinated:{
    type:String,
    required:true
},
diet:{
    type : String,
    required :true
},
vetCheck:{
    type : String,
    required :true
},

imgUrl:{
    type : String,
    required :true
},
gender:{
    type : String,
    required :true
},
about:{
    type : String,
    required :true
},
status:{
    type:String,
    default:"Available"
}


 })



const pets = mongoose.model("pets",petSchema)
 module.exports =pets