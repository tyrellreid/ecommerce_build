import { Product, Order, Coupon, CartItem } from './types'
import fs from 'fs'
import path from 'path'

const dataDir = path.join(process.cwd(), 'data')

// Ensure data directory exists
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true })
}

const productsFile = path.join(dataDir, 'products.json')
const ordersFile = path.join(dataDir, 'orders.json')
const couponsFile = path.join(dataDir, 'coupons.json')

// Initialize files if they don't exist
function initFile(filePath: string, defaultValue: any) {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultValue, null, 2))
  }
}

initFile(productsFile, [])
initFile(ordersFile, [])
initFile(couponsFile, [])

// Products
export function getProducts(): Product[] {
  try {
    const data = fs.readFileSync(productsFile, 'utf-8')
    return JSON.parse(data)
  } catch {
    return []
  }
}

export function getProduct(id: string): Product | undefined {
  const products = getProducts()
  return products.find(p => p.id === id)
}

export function saveProducts(products: Product[]) {
  fs.writeFileSync(productsFile, JSON.stringify(products, null, 2))
}

export function createProduct(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Product {
  const products = getProducts()
  const newProduct: Product = {
    ...product,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  products.push(newProduct)
  saveProducts(products)
  return newProduct
}

export function updateProduct(id: string, updates: Partial<Product>): Product | null {
  const products = getProducts()
  const index = products.findIndex(p => p.id === id)
  if (index === -1) return null
  
  products[index] = {
    ...products[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  saveProducts(products)
  return products[index]
}

export function deleteProduct(id: string): boolean {
  const products = getProducts()
  const filtered = products.filter(p => p.id !== id)
  if (filtered.length === products.length) return false
  saveProducts(filtered)
  return true
}

// Orders
export function getOrders(): Order[] {
  try {
    const data = fs.readFileSync(ordersFile, 'utf-8')
    return JSON.parse(data)
  } catch {
    return []
  }
}

export function getOrder(id: string): Order | undefined {
  const orders = getOrders()
  return orders.find(o => o.id === id)
}

export function saveOrders(orders: Order[]) {
  fs.writeFileSync(ordersFile, JSON.stringify(orders, null, 2))
}

export function createOrder(order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Order {
  const orders = getOrders()
  const newOrder: Order = {
    ...order,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  orders.push(newOrder)
  saveOrders(orders)
  return newOrder
}

export function updateOrder(id: string, updates: Partial<Order>): Order | null {
  const orders = getOrders()
  const index = orders.findIndex(o => o.id === id)
  if (index === -1) return null
  
  orders[index] = {
    ...orders[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }
  saveOrders(orders)
  return orders[index]
}

// Coupons
export function getCoupons(): Coupon[] {
  try {
    const data = fs.readFileSync(couponsFile, 'utf-8')
    return JSON.parse(data)
  } catch {
    return []
  }
}

export function getCoupon(code: string): Coupon | undefined {
  const coupons = getCoupons()
  return coupons.find(c => c.code.toLowerCase() === code.toLowerCase() && c.isActive)
}

export function saveCoupons(coupons: Coupon[]) {
  fs.writeFileSync(couponsFile, JSON.stringify(coupons, null, 2))
}

export function createCoupon(coupon: Omit<Coupon, 'id' | 'usedCount'>): Coupon {
  const coupons = getCoupons()
  const newCoupon: Coupon = {
    ...coupon,
    id: Date.now().toString(),
    usedCount: 0,
  }
  coupons.push(newCoupon)
  saveCoupons(coupons)
  return newCoupon
}

export function updateCoupon(id: string, updates: Partial<Coupon>): Coupon | null {
  const coupons = getCoupons()
  const index = coupons.findIndex(c => c.id === id)
  if (index === -1) return null
  
  coupons[index] = {
    ...coupons[index],
    ...updates,
  }
  saveCoupons(coupons)
  return coupons[index]
}

export function deleteCoupon(id: string): boolean {
  const coupons = getCoupons()
  const filtered = coupons.filter(c => c.id !== id)
  if (filtered.length === coupons.length) return false
  saveCoupons(filtered)
  return true
}

