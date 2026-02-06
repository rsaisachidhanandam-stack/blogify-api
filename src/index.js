const express = require("express")

let app= express()  

const userRouter = require("./routes/userRouter")


app.use("/user",userRouter)








app.listen(8080,()=>{
    console.log("app is listening ")
})