//1 import express
const express = require("express")
//2 create server
const collegeClubServer = express()
//3 create port
const PORT = 3000
//4 tell server to listen
collegeClubServer.listen(PORT,()=>{
    console.log(`collegeclub server started running successfully at port number ${PORT} ,waiting for client request`);
    
})
//5.import cors
const cors = require("cors")
//6.tell server to use cors
collegeClubServer.use(cors())

//10 . parse request this is the middileware parse json data and send to router
collegeClubServer.use(express.json())

//7.import dotenv
 require("dotenv").config()


//8.import routes
const router = require("./router")

//11.import connection
require("./db/connection")
//9.tell server to use router

collegeClubServer.use(router)

//uploading img
collegeClubServer.use("/imageuploads", express.static("./imageuploads"))
 




collegeClubServer.get("/",(req , res)=>{
    res.status(200).send(`collegeclub server started running successfully and waiting for client request`)
})

// collegeClubServer.post("/",(req ,res)=>{
//         res.status(200).send(`POST REQUEST`)

// })