import { NextResponse } from 'next/server'
import { getOrders, getProducts } from '@/lib/db'
import { format, subDays } from 'date-fns'

export async function GET() {
  const orders = getOrders()
  const products = getProducts()

  // Calculate totals
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0)
  const totalOrders = orders.length
  const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0

  // Revenue and orders by date (last 30 days)
  const dateMap = new Map<string, { revenue: number; orders: number }>()
  const thirtyDaysAgo = subDays(new Date(), 30)

  orders
    .filter(order => new Date(order.createdAt) >= thirtyDaysAgo)
    .forEach(order => {
      const date = format(new Date(order.createdAt), 'yyyy-MM-dd')
      const existing = dateMap.get(date) || { revenue: 0, orders: 0 }
      dateMap.set(date, {
        revenue: existing.revenue + order.total,
        orders: existing.orders + 1,
      })
    })

  const revenueByDate = Array.from(dateMap.entries())
    .map(([date, data]) => ({ date, revenue: data.revenue }))
    .sort((a, b) => a.date.localeCompare(b.date))

  const ordersByDate = Array.from(dateMap.entries())
    .map(([date, data]) => ({ date, orders: data.orders }))
    .sort((a, b) => a.date.localeCompare(b.date))

  // Top products
  const productSales = new Map<string, { sales: number; revenue: number }>()
  
  orders.forEach(order => {
    order.items.forEach(item => {
      const existing = productSales.get(item.productId) || { sales: 0, revenue: 0 }
      const product = products.find(p => p.id === item.productId)
      if (product) {
        productSales.set(item.productId, {
          sales: existing.sales + item.quantity,
          revenue: existing.revenue + (product.price * item.quantity),
        })
      }
    })
  })

  const topProducts = Array.from(productSales.entries())
    .map(([productId, data]) => {
      const product = products.find(p => p.id === productId)
      return {
        productId,
        name: product?.name || 'Unknown',
        sales: data.sales,
        revenue: data.revenue,
      }
    })
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 10)

  return NextResponse.json({
    totalRevenue,
    totalOrders,
    averageOrderValue,
    revenueByDate,
    ordersByDate,
    topProducts,
  })
}

