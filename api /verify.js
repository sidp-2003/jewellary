// Vercel serverless function: verifies the Razorpay payment signature.
const crypto = require('crypto');

module.exports = (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { razorpay_order_id: o, razorpay_payment_id: p, razorpay_signature: s } = req.body || {};
  if (!o || !p || !s || !process.env.RAZORPAY_KEY_SECRET) return res.status(400).json({ ok: false });
  const expected = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET).update(`${o}|${p}`).digest('hex');
  const ok = expected.length === s.length && crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(s));
  res.status(ok ? 200 : 400).json({ ok });
};
