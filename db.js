const mongoose = require('mongoose');
const mongoDbConnect =  async ()=>{
    try {
        mongoose.connect("mongodb://localhost:27017/passwordmanager");
        console.log("mongoDb connected successfully !")
    } catch (error) {
        console.log("Failed to connect mongodb");
        
    }
}
module.exports = mongoDbConnect;