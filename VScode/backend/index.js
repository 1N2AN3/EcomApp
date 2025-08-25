//importing
const express=require("express")
require("./connection")
var userModel=require("./model/user")
var productModel=require("./model/product")
var cartModel=require("./model/cart")
var cors = require('cors')

//initialising
const app= express()
//mid
app.use(express.json())
app.use(cors())


// login
app.post("/login", async (req, res) => {
  try {
    var user = await userModel.findOne({ Email: req.body.Email });
    if (!user) {
      return res.send({message:"User not found"});
    }
    if (user.Password === req.body.password) {
       return res.send({
        message: "Logged in successfully",
        userType: user.userType,
        name: user.Username,       
        email: user.Email,     
        userId: user._id
      });
    } else {
      return res.send({message:"Invalid credentials"});
    }
  } catch (error) {
    console.log(error);
    return res.send({message:"An error occurred"});
  }
})

//User api
// to create signup data
app.post("/signup", async (req, res) => {
  try {
    await userModel(req.body).save();
    res.send({message:"Signed up successful!!"});
  } catch (error) {
    console.log(error);
  }
});


app.get("/view",async(req, res)=>{
    var newdata=await userModel.find()
    res.send(newdata)
})

app.delete("/remove/:id",async(req, res)=>{
    await userModel.findByIdAndDelete(req.params.id)
    res.send("Data Deleted")
})

app.put("/update/:id",async(req, res)=>{
    await userModel.findByIdAndUpdate(req.params.id,req.body)
    res.send("data updated")
})

//prouct api
app.post("/addpd",async(req, res)=>{
    await productModel(req.body).save()
    res.send("Data Added")
})

app.get("/viewpd",async(req, res)=>{
    var newdata=await productModel.find()
    res.send(newdata)
})

app.delete("/removepd/:id",async(req, res)=>{
    await productModel.findByIdAndDelete(req.params.id)
    res.send("Data Deleted")
})

app.put("/updatepd/:id",async(req, res)=>{
    await productModel.findByIdAndUpdate(req.params.id,req.body)
    res.send("data updated")
})

//cart api
app.post("/add/cart",async(req, res)=>{
    await cartModel(req.body).save()
    res.send("Data Added")
})

app.get("/view/cart",async(req, res)=>{
    var newdata=await cartModel.find()
    res.send(newdata)
})

app.delete("/remove/cart/:id",async(req, res)=>{
    await cartModel.findByIdAndDelete(req.params.id)
    res.send("Data Deleted")
})

app.put("/update/cart/:id",async(req, res)=>{
    await cartModel.findByIdAndUpdate(req.params.id,req.body)
    res.send("data updated")
})


//port setting
app.listen(3005,()=>{
    console.log("port is running")
})