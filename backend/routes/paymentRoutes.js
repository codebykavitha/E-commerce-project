const express = require("express");
const router = express.Router();
const payment = require("../controllers/paymentController");

router.post("/create-order", payment.createOrder);
router.post("/verify-payment", payment.verifyPayment);

module.exports = router;
