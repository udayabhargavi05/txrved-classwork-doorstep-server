const mongoose =require('mongoose');

const OrdersSchema = new mongoose.Schema({

        name : String,
        role : String,
        adid : Number
})

 const Order= mongoose.model("Order",OrdersSchema);

module.exports = Order;
