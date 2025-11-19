'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { Order, Product } from '@/lib/types'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'

export default function OrderPage() {
  const params = useParams()
  const [order, setOrder] = useState<Order | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch(`/api/orders/${params.id}`).then(res => res.json()),
      fetch('/api/products').then(res => res.json()),
    ]).then(([orderData, productsData]) => {
      setOrder(orderData)
      setProducts(productsData)
      setLoading(false)
    })
  }, [params.id])

  if (loading) {
    return <div className="max-w-7xl mx-auto px-4 py-8">Loading...</div>
  }

  if (!order) {
    return <div className="max-w-7xl mx-auto px-4 py-8">Order not found</div>
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-lg shadow-sm p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmation</h1>
            <p className="text-gray-600">Order #{order.id}</p>
          </div>
          <div className="flex items-center space-x-2 text-green-600">
            <CheckCircle className="w-6 h-6" />
            <span className="font-semibold capitalize">{order.status}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Customer Information</h3>
            <p className="text-gray-600">{order.customerName}</p>
            <p className="text-gray-600">{order.customerEmail}</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Shipping Address</h3>
            <p className="text-gray-600">{order.shippingAddress}</p>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Order Items</h3>
          <div className="border rounded-lg divide-y">
            {order.items.map(item => {
              const product = products.find(p => p.id === item.productId)
              if (!product) return null
              
              return (
                <div key={item.productId} className="p-4 flex justify-between items-center">
                  <div>
                    <p className="font-medium text-gray-900">{product.name}</p>
                    <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                  </div>
                  <p className="font-semibold text-gray-900">
                    ${(product.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        <div className="border-t pt-6">
          <div className="space-y-2 max-w-md ml-auto">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${order.subtotal.toFixed(2)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount {order.couponCode && `(${order.couponCode})`}</span>
                <span>-${order.discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between font-bold text-xl text-gray-900 pt-2 border-t">
              <span>Total</span>
              <span>${order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <Link href="/" className="text-primary-600 hover:text-primary-700">
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}

