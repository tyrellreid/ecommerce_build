import { NextRequest, NextResponse } from 'next/server'
import { getOrders, createOrder, getCoupons, getCoupon, saveCoupons } from '@/lib/db'

export async function GET() {
  const orders = getOrders()
  return NextResponse.json(orders)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const order = createOrder(body)
    
    // Increment coupon usage if a coupon was used
    if (body.couponCode) {
      const coupons = getCoupons()
      const coupon = coupons.find(c => c.code.toLowerCase() === body.couponCode.toLowerCase())
      if (coupon) {
        coupon.usedCount += 1
        saveCoupons(coupons)
      }
    }
    
    return NextResponse.json(order, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
}

