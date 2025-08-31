const Payment = require('../models/PaymentsSchema');
exports.createPayment = async (req,res) =>{
    const  newPayment = new Payment(req.body);

			newPayment.save();        //commit or making permenanat of changes

			res.status(201).json(newPayment);

};

exports.getPayments = async(req,res) =>{
//fiter is used to storet hr conditions to be applied in our table
	const filter = {};

	if(req.query.amount)	filter.amount = req.query.amount;
    if(req.query.pay_mode)  filter.pay_mode = req.query.pay_mode;
	if(req.query.pay_type) 	filter.pay_type= req.query.pay_type;
	if(req.query.payid)	filter.payid= req.query.payid;
	const payments = await Payment.find(filter);  	

	if(!payments || payments.length===0) 	return res.status(404).json({msg : "No Such Payments types exist"});
		res.json(payments);
   };

exports.updatePayments = async(req,res) =>{
//fiter is used to storet hr conditions to be applied in our table
	const filter = {};

	if(req.query._id)	filter.payid = req.query._id;
   
	const upayments= await Payment.findOneAndUpdate(filter, req.body, { new: true });	

	if(!upayments || upayments.length===0) 	return res.status(404).json({msg : "No Such Payments types exist to update"});
		res.json(upayments);
   };

   exports.deletePayments = async(req,res) =>{
//fiter is used to storet hr conditions to be applied in our table
	const filter = {};

	if(req.query.payid)	filter.payid = req.query.payid;
   
	const upayments= await Payment.findOneAndDelete(filter, req.body, { new: true });	

	if(!upayments || upayments.length===0) 	return res.status(404).json({msg : "No Such Payments types exist to delete"});
		res.json(upayments);
   };



