import { NextRequest, NextResponse } from 'next/server'
import { getCoupons, createCoupon } from '@/lib/db'

export async function GET() {
  const coupons = getCoupons()
  return NextResponse.json(coupons)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const coupon = createCoupon(body)
    return NextResponse.json(coupon, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
}

