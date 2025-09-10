const mongoose = require('mongoose')

var schema=mongoose.Schema({
    Username:{ type: String, required: true },
    Email:{ type: String, required: true },
    Password:{ type: String, required: true },
    userType: { type: String, enum: ["admin", "user"],default: "user" },
}
)

var user=mongoose.model("user",schema)
module.exports=user