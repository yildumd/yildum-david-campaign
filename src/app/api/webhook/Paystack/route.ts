// app/api/webhook/flutterwave/route.ts
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const body = await request.json()
  
  // Verify webhook signature (implement properly in production)
  const signature = request.headers.get('verif-hash')
  
  // Process the webhook
  if (body.event === 'charge.completed' && body.data.status === 'successful') {
    const { tx_ref, amount, currency } = body.data
    
    // Update your database
    // Send confirmation email
    // Update movement stats
    
    console.log(`Payment successful: ${tx_ref} - ${amount} ${currency}`)
  }

  return NextResponse.json({ status: 'success' })
}