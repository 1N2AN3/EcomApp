const mongoose = require('mongoose')

mongoose.connect("mongodb+srv://athulvijayan:athul@cluster0.cq7c6us.mongodb.net/user?retryWrites=true&w=majority&appName=Cluster0")
.then(() => console.log('Connected!'))
.catch((err)=>console.log(err))