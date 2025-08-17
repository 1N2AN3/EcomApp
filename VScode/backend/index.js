//importing
const express=require("express")
require("./connection")
var userModel=require("./model/user")
var cors = require('cors')

//initialising
const app= express()
//mid
app.use(express.json())
app.use(cors())


app.get('/', (req, res) => {
  res.send('Hello World')
})
app.get('/trial', (req, res) => {
  res.send('Its a trial page')
})


//add api
app.post("/add",async(req, res)=>{
    await userModel(req.body).save()
    res.send("Data Added")
})

//port setting
app.listen(3005,()=>{
    console.log("port is running")
})