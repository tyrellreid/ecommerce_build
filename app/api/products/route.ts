import { NextRequest, NextResponse } from 'next/server'
import { getProducts, createProduct } from '@/lib/db'

export async function GET() {
  const products = getProducts()
  return NextResponse.json(products)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const product = createProduct(body)
    return NextResponse.json(product, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
}

