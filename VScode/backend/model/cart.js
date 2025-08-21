const mongoose = require('mongoose')

var schema=mongoose.Schema({
    Productname:String,
    Description:String,
    Price:Number,
    Image:String
})

var cartSpace=mongoose.model("cart",schema)
module.exports=cartSpace