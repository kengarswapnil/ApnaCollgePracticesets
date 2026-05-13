const mongoose = require('mongoose')

const connectDB =  async ()=>{
  try{
    
 await mongoose.connect(process.env.MONGO_URL)
.then(()=> console.log("Conntectd"))


  }catch(err){ console.log("connection error")}
}

 

module.exports =  connectDB;