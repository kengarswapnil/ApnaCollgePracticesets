require('dotenv').config(); 
const express = require('express')
const connectDB = require('./config/db')


const cors = require('cors');

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST"],
}));

const app = express()
const userRouter = require('./Routers/UserRouter')


connectDB();
app.use(express.json());


// app.use('/',(req,res)=>{
//   res.send(
//   `
//   Hello world
//   `)  
// })

app.use('/api',userRouter)

app.listen(3000,()=>{
  console.log("Server running at 3000")
})