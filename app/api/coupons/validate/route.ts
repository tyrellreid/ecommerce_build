import { NextRequest, NextResponse } from 'next/server'
import { getCoupon } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const { code, subtotal } = await request.json()
    const coupon = getCoupon(code)
    
    if (!coupon) {
      return NextResponse.json({ valid: false, error: 'Invalid coupon code' })
    }

    const now = new Date()
    const validFrom = new Date(coupon.validFrom)
    const validUntil = new Date(coupon.validUntil)

    if (now < validFrom || now > validUntil) {
      return NextResponse.json({ valid: false, error: 'Coupon has expired' })
    }

    if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
      return NextResponse.json({ valid: false, error: 'Coupon usage limit reached' })
    }

    if (coupon.minPurchase && subtotal < coupon.minPurchase) {
      return NextResponse.json({ 
        valid: false, 
        error: `Minimum purchase of $${coupon.minPurchase} required` 
      })
    }

    let discount = 0
    if (coupon.discountType === 'percentage') {
      discount = (subtotal * coupon.discountValue) / 100
      if (coupon.maxDiscount) {
        discount = Math.min(discount, coupon.maxDiscount)
      }
    } else {
      discount = coupon.discountValue
    }

    return NextResponse.json({ 
      valid: true, 
      discount: Math.min(discount, subtotal),
      coupon 
    })
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
}

