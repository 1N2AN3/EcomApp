const mongoose = require('mongoose')

var schema=mongoose.Schema({
    Productname:String,
    Description:String,
    Price:Number,
    Image:String
})

var productSpace=mongoose.model("product",schema)
module.exports=productSpace