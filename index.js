require('dotenv').config();     //loading the .env file attributes 
const PORT = process.env.PORT;
const express = require('express');
const dbconnect = require('./db/connectdb');
const paymentsRoutes = require('./routes/paymentsRoutes');
const app = express();
//connecting with the database
dbconnect();
const authRoutes = require('./routes/authRoutes'); 
app.use(express.json());
//routes
app.use('/api/payments',paymentsRoutes);
//app.use('/api/orders',ordersRoutes);
//app.use('/api/products',productsRoutes);
app.use('/api/auth',authRoutes);   



//starting the server
app.listen(PORT,()=> {
    console.log(`serevr is running ${ PORT }`);
});

