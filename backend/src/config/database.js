const mongoose = require('mongoose')

async function connectDb() {

    mongoose.connect(process.env.MONGO_URI)
     .then(()=>{
        console.log("Database Connected")
     })
     .catch((err)=>{
        console.log("Error in Db connecting ", err)
     })
    
}

module.exports = connectDb