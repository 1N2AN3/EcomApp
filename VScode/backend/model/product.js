const mongoose = require('mongoose')

var schema=mongoose.Schema({
    Productname:{ type: String, required: true },
    Description:{ type: String, required: true },
    Price:{ type: String, required: true },
    Image:{ type: String, required: true ,default:'' }
})

var productSpace=mongoose.model("product",schema)
module.exports=productSpace