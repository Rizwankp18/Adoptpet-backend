// import token
const jwt =require("jsonwebtoken")

const users = require("../models/userModels");
const admins = require("../models/AdminMode");

// register




exports.registerController= async (req,res)=>{

    const{fullname,email,password}=req.body
    console.log(fullname,email,password);
  
    try {

        const existingUser = await users.findOne({email})

        if (existingUser) {

            res.status(406).json("user already exist")
            
        }else{
            const newUser = new users({
                fullname,
                email,
                password
            })
            await newUser.save()
            res.status(200).json(newUser)
        }
    
} catch (error) {
    res.status(500).json(error)
}

}

// login 
exports.userLoginController = async (req,res)=>{
 const{email,password}=req.body
    console.log(email,password);
 try {
    const existingUser = await users.findOne({email})
    if (existingUser) {
        if (existingUser.password == password) {
            const token = jwt.sign({usermail:existingUser.email},process.env.secretKey)
            res.status(200).json({existingUser,token})
        }else{
res.status(401).json("incorrect password or email")
        }
        
    }else{
        res.status(406).json("user doesn't found")
    }
    
 } catch (error) {
    res.status(500).json(error)
 }

}

// admin log in
exports.adminLoginController = async (req,res)=>{
 const{email,password}=req.body
 console.log(email,password);
 
 try {
    const existingAdmin = await admins.findOne({email})
    if (existingAdmin) {
        if (existingAdmin.password == password) {
           const token = jwt.sign({usermail:existingAdmin.email},process.env.secretKey2)
            res.status(200).json({existingAdmin,token})
        }else{
res.status(401).json("incorrect password or email")
        }
        
    }else{
        res.status(406).json("user doesn't found")
    }
    
 } catch (error) {
    res.status(500).json(error)
 }

}
