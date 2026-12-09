// Vercel serverless function: creates a Razorpay order with prices taken from the server-side catalogue.
const catalog = require('./_catalog.json');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET } = process.env;
  if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) return res.status(503).json({ error: 'Payments not configured' });

  const items = Array.isArray(req.body && req.body.items) ? req.body.items : [];
  let total = 0;
  for (const it of items) {
    const price = catalog[it.id], q = Number(it.q);
    if (!price || !Number.isInteger(q) || q < 1 || q > 10) return res.status(400).json({ error: 'Invalid cart' });
    total += price * q;
  }
  if (!total) return res.status(400).json({ error: 'Empty cart' });

  const r = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Basic ' + Buffer.from(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`).toString('base64')
    },
    body: JSON.stringify({ amount: total * 100, currency: 'INR', receipt: 'aur_' + Date.now(), notes: { items: JSON.stringify(items) } })
  });
  const order = await r.json();
  if (!r.ok) return res.status(502).json({ error: 'Could not create order' });
  res.status(200).json({ keyId: RAZORPAY_KEY_ID, orderId: order.id, amount: order.amount, currency: order.currency });
};
