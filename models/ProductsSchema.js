const mongoose =require('mongoose');

const ProductsSchema = new mongoose.Schema({

        name : String,
        role : String,
        adid : Number
})

 const Product= mongoose.model("Product",ProductssSchema);

module.exports = Product;