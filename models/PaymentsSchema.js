const mongoose = require('mongoose');

const PaymentsSchema = new mongoose.Schema({

        pay_date : Date,
        pay_mode : String,
        pay_type : String,
        payid : Number,
        amount : Number
})

 const Payment= mongoose.model("Payment",PaymentsSchema);

module.exports = Payment;