const Order = require('../models/OrderSchema');

exports.createOrders = async (req,res) =>{
    const  order = new Order(req.body);

			order.save();        //commit or making permenanat of changes

			res.status(201).json(order);

};
exports.getOrders = async(req,res) =>{
    const orders = await Order.find()   //request parameter is optional 
    res.json(orders);
};

