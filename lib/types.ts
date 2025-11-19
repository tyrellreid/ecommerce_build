export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  stock: number
  createdAt: string
  updatedAt: string
}

export interface CartItem {
  productId: string
  quantity: number
  product?: Product
}

export interface Coupon {
  id: string
  code: string
  discountType: 'percentage' | 'fixed'
  discountValue: number
  minPurchase?: number
  maxDiscount?: number
  validFrom: string
  validUntil: string
  usageLimit?: number
  usedCount: number
  isActive: boolean
}

export interface Order {
  id: string
  items: CartItem[]
  subtotal: number
  discount: number
  total: number
  couponCode?: string
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  customerName: string
  customerEmail: string
  shippingAddress: string
  createdAt: string
  updatedAt: string
}

export interface SalesAnalytics {
  totalRevenue: number
  totalOrders: number
  averageOrderValue: number
  revenueByDate: { date: string; revenue: number }[]
  ordersByDate: { date: string; orders: number }[]
  topProducts: { productId: string; name: string; sales: number; revenue: number }[]
}

