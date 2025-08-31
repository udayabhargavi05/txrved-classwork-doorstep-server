const Admin = require('../../models/AdminSchema');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


exports.register = async (req,res) => {
    const {username, password} = req.body;
    let user = await Admin.findOne({username});
    if(user)    return res.status(400).json({msg : "User already exists"});
    
    //hashing the password  not to save the password in a plain text in the database
    const salt = await bcrypt.genSalt(10);
    const securePass = await bcrypt.hash(password , salt);
    user = new Admin({username, password: securePass});
    await user.save();

    res.status(201).json({msg : "User registered sucessfully"});
};

exports.login = async(req,res) => {
     const {username, password} = req.body;

     


    let user = await Admin.findOne({username});

   
    if(!user)    return res.status(400).json({msg : "Invalid username"});

    //comparing plain text password with hash password 

    const isEqual = await bcrypt.compare(password,user.password);
    if(!isEqual)    return res.status(400).json({msg : "Invalid password"});

    //creating jwt token
    const token = jwt.sign({id: user._id},process.env.SECRET_KEY,{expiresIn:"1h"});
    res.json({token});
};