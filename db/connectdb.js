require('dotenv').config();
const mongoose = require('mongoose');

const mongodbURI = process.env.MONGODB_URI;
const dbconnect = ()=>{
    mongoose.connect(mongodbURI)
.then(()=>console.log("Database is connected"))
.catch(err=>console.error("Unable to connect with Database",err));
}

module.exports =  dbconnect;