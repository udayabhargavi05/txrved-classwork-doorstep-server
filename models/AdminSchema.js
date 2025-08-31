const mongoose =require('mongoose');

const AdminSchema = new mongoose.Schema({

        username : {type:String, required:true, unique:true},
        password : {type:String, required:true} 
        
})

// const Admin= mongoose.model("Admin",AdminSchema);
// AdminSchema.set('autoIndex', true);

const Admin = mongoose.model("Admin", AdminSchema);
//Admin.syncIndexes();  // this will drop old indexes and recreate as per schema


module.exports = Admin;
