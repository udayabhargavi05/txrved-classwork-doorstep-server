const express = require('express');

const router = express.Router();

const paymentController = require('../controllers/paymentController');

router.get('/', paymentController.getPayments);

router.post('/', paymentController.createPayment);

router.put('/', paymentController.updatePayments);

router.delete('/',paymentController.deletePayments);

module.exports = router;
