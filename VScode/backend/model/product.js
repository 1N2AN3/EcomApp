const mongoose = require('mongoose')

var schema=mongoose.Schema({
    Productname:String,
    Description:String
})

var productSpace=mongoose.model("product",schema)
module.exports=productSpace