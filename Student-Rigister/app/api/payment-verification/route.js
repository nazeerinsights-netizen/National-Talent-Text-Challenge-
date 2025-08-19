import crypto from 'crypto';

export async function POST(request) {
  const body = await request.json();
  
  // Verify payment signature
  const generatedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(`${body.razorpay_order_id}|${body.razorpay_payment_id}`)
    .digest('hex');

  if (generatedSignature !== body.razorpay_signature) {
    return Response.json(
      { error: 'Invalid payment signature' },
      { status: 400 }
    );
  }

  // Prepare data for Google Sheets
  const sheetData = {
    timestamp: new Date().toISOString(),
    name: body.name,
    email: body.email,
    phone: body.phone,
    school: body.school,
    grade: body.className,
    payment_id: body.razorpay_payment_id,
    order_id: body.razorpay_order_id,
    amount: 99,
    currency: 'INR',
    status: 'success'
  };

  try {
    // Send to Google Apps Script
    const response = await fetch(process.env.GOOGLE_APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(sheetData)
    });

    if (!response.ok) {
      throw new Error('Google Sheets update failed');
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error('Google Sheets update error:', error);
    return Response.json(
      { error: 'Failed to update registration record' },
      { status: 500 }
    );
  }
}