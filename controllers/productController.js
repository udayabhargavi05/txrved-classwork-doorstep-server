const Product = require('../models/ProductsSchema');

exports.getProducts = async(req,res) =>{
    const products = await Product.find()   //request parameter is optional 
    res.json(products);
};

