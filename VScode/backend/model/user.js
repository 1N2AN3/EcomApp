const mongoose = require('mongoose')

var schema=mongoose.Schema({
    Username:String,
    Email:String,
    Password:String,
    ConfirmPassword:String,
    userType: { type: String, enum: ["admin", "user"],default: "user" },
}
)

var user=mongoose.model("user",schema)
module.exports=user