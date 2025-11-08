const jwt =require("jsonwebtoken")


const jwtMiddleware = (req,res,next)=>{
    console.log(`inside jwt middle ware`);
    const token = req.headers["authorization"].split(" ")[1]
    // console.log(token);
    try {
        const jwtResponse =jwt.verify(token,process.env.secretKey2)
        console.log(jwtResponse);
        req.payload = jwtResponse.usermail
        
            next()

        
    } catch (error) {
        res.status(401).json("authorization failed",error)
    }
    
    
}
module.exports=jwtMiddleware