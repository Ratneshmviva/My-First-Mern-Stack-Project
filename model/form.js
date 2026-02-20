const mongoose = require('mongoose')
const formSchema = new mongoose.Schema({
    emailId:{
        type:String,
        require:true
    },
    password:{
        type:String,
        require:true
    },
    websiteName:{
        type:String,
        require:true
    }
}) 

module.exports = mongoose.model('formSchema',formSchema);