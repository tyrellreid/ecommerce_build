import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'
import { ShoppingCart, Package, BarChart3 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'E-Commerce Platform',
  description: 'Modern e-commerce platform with admin dashboard',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex">
                <Link href="/" className="flex items-center px-2 py-2 text-xl font-bold text-primary-600">
                  E-Commerce
                </Link>
                <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                  <Link href="/" className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900 hover:text-primary-600">
                    Products
                  </Link>
                  <Link href="/cart" className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900 hover:text-primary-600">
                    Cart
                  </Link>
                  <Link href="/admin" className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900 hover:text-primary-600">
                    <BarChart3 className="w-4 h-4 mr-1" />
                    Admin
                  </Link>
                </div>
              </div>
              <div className="flex items-center">
                <Link href="/cart" className="p-2 text-gray-600 hover:text-primary-600">
                  <ShoppingCart className="w-6 h-6" />
                </Link>
              </div>
            </div>
          </div>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  )
}

