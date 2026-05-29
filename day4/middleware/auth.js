const jwt=require("jsonwebtoken");
const { model } = require("mongoose");
const auth=async (req,res,next) => {
try{
 const token=request.headers.authroization;
 if(!token){
    return res.status(401).json({
        status:false,
        message:"Token not found"
    })

    const decided=await jwt.verify(token,process.env.secret_key) 

    next()
 }
} 
catch (error) {
    res,status(401).send(error.message)

}
}
module.exports=auth;