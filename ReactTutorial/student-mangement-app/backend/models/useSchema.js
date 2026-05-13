const mongoose = require('mongoose')

const userSchema  = mongoose.Schema({
  name:{
    type:String,
    required:true
  },
  age:{
    type:Number,
    required:true
  },
  course:{
    type:String,
    required:true
  }
  
})

const Student = mongoose.model('student',userSchema)
module.exports = Student;