import Razorpay from 'razorpay';

export async function POST() {
  const razorpay = new Razorpay({
    key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });

  try {
    const order = await razorpay.orders.create({
      amount: 9900, // ₹99 in paise
      currency: 'INR',
      payment_capture: 1
    });

    return Response.json({ order });
  } catch (error) {
    console.error('Razorpay order creation failed:', error);
    return Response.json(
      { error: 'Failed to create payment order' },
      { status: 500 }
    );
  }
}