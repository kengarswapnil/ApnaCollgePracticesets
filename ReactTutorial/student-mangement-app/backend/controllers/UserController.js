const Student = require('../models/useSchema')


  const add = async (req ,res)=>{
    try{
      const {name,age,course} = req.body;
      const newstudent = new Student({
        name,
        age,
        course
      });

      await newstudent.save();
       res.status(201).json({
      message: "Student Added",
      data: newstudent
    });

    }catch(error){
      res.status(500).send("Error: "+error.message)
    }
  }



  const getStudent = async(req,res)=>{
    try{
      const students = await Student.find();
      res.status(200).json(students) 
    }catch(error){
      console.log(error)
      res.status(500).send("Error"+error.message)
    }
  }

  module.exports = {add,getStudent};
