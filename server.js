import express from 'express';
import cors from 'cors';
import Razorpay from 'razorpay';

const app = express();
app.use(cors());
app.use(express.json());

// ==========================================
// 🔑 RAZORPAY KEYS (TEST MODE)
// Replace these with your Live Keys later!
// ==========================================
const razorpay = new Razorpay({
  key_id: 'rzp_live_SjjjZVpzNUZe0j',
  key_secret: '5QLay1y8jToq7PDcu5vg1Iad',
});

// Endpoint to create a secure order
app.post('/create-order', async (req, res) => {
  try {
    const { currency } = req.body;
    
    // Pricing Logic
    // INR = 1000 paise (₹10)
    // USD = 50 cents ($0.50)
    const amount = currency === 'USD' ? 50 : 1000; 

    const options = {
      amount: amount, 
      currency: currency,
      receipt: `receipt_${Date.now()}`
    };

    const order = await razorpay.orders.create(options);
    
    console.log(`✅ Order Created: ${order.id} for amount ${order.amount}`);
    
    res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency
    });
  } catch (error) {
    console.error('❌ Error creating Razorpay order:', error);
    res.status(500).json({ error: 'Failed to create payment order.' });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`✅ Secure Razorpay Backend running at http://localhost:${PORT}`);
});
