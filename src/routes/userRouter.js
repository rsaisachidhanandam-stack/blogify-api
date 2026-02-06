let express = require("express")

let userRouter=express.Router()  


userRouter.post("/signup",(req,res)=>{
    try {
 
        
        res.status(200).json("signup successfull")
    } catch (error) {
         res.status(500).json("internal server error")
    }
})



userRouter.post("/login",(req,res)=>{
    try {
        
        
    } catch (error) {
         res.status(500).json("internal server error")
    }
})


module.exports = userRouter