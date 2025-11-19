import { NextRequest, NextResponse } from 'next/server'
import { getCoupons, updateCoupon, deleteCoupon } from '@/lib/db'

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const coupon = updateCoupon(params.id, body)
    if (!coupon) {
      return NextResponse.json({ error: 'Coupon not found' }, { status: 404 })
    }
    return NextResponse.json(coupon)
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const success = deleteCoupon(params.id)
  if (!success) {
    return NextResponse.json({ error: 'Coupon not found' }, { status: 404 })
  }
  return NextResponse.json({ success: true })
}

