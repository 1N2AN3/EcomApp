const mongoose = require('mongoose')

var schema=mongoose.Schema({
    Username:String,
    Email:String,
    Password:String,
    ConfirmPassword:String,
})

var ecomApp=mongoose.model("ecomapp",schema)
module.exports=ecomApp