# E-Commerce Platform with Admin Dashboard

A full-featured e-commerce platform built with Next.js 14, TypeScript, and Tailwind CSS. This platform includes product management, shopping cart, checkout, order management, coupon codes, and comprehensive sales analytics.

## Features

### Customer Features
- **Product Catalog**: Browse products with images, descriptions, and pricing
- **Product Details**: View detailed product information
- **Shopping Cart**: Add/remove items, update quantities
- **Coupon Codes**: Apply discount codes at checkout
- **Checkout**: Complete order placement with customer information
- **Order Confirmation**: View order details after purchase

### Admin Features
- **Product CRUD**: Create, read, update, and delete products
- **Order Management**: View all orders and update order status
- **Coupon Management**: Create and manage discount codes with various options
- **Sales Analytics Dashboard**: 
  - Total revenue, orders, and average order value
  - Revenue and orders trends over time (charts)
  - Top selling products
  - Interactive charts using Recharts

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Data Storage**: JSON files (easily replaceable with a database)

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Project Structure

```
ecomm/
├── app/
│   ├── admin/              # Admin dashboard pages
│   │   ├── products/       # Product CRUD
│   │   ├── orders/         # Order management
│   │   └── coupons/        # Coupon management
│   ├── api/                # API routes
│   ├── cart/               # Shopping cart page
│   ├── checkout/           # Checkout page
│   ├── orders/             # Order confirmation
│   └── products/           # Product detail pages
├── lib/
│   ├── db.ts              # Database functions
│   └── types.ts           # TypeScript types
└── data/                   # JSON data files (auto-created)
```

## Usage

### Adding Products

1. Navigate to Admin Dashboard → Products
2. Click "Add Product"
3. Fill in product details (name, description, price, stock, category, image URL)
4. Save the product

### Creating Coupons

1. Navigate to Admin Dashboard → Coupons
2. Click "Create Coupon"
3. Configure:
   - Coupon code
   - Discount type (percentage or fixed amount)
   - Discount value
   - Minimum purchase (optional)
   - Maximum discount (for percentage coupons)
   - Validity period
   - Usage limit (optional)
4. Save the coupon

### Managing Orders

1. Navigate to Admin Dashboard → Orders
2. View all orders with customer information
3. Update order status (pending → processing → shipped → delivered)
4. Click "View" to see order details

### Viewing Analytics

1. Navigate to Admin Dashboard
2. View key metrics at the top
3. Check revenue and orders trends in charts
4. Review top-selling products

## API Endpoints

- `GET /api/products` - Get all products
- `POST /api/products` - Create a product
- `GET /api/products/[id]` - Get a product
- `PUT /api/products/[id]` - Update a product
- `DELETE /api/products/[id]` - Delete a product

- `GET /api/orders` - Get all orders
- `POST /api/orders` - Create an order
- `GET /api/orders/[id]` - Get an order
- `PUT /api/orders/[id]` - Update an order

- `GET /api/coupons` - Get all coupons
- `POST /api/coupons` - Create a coupon
- `PUT /api/coupons/[id]` - Update a coupon
- `DELETE /api/coupons/[id]` - Delete a coupon
- `POST /api/coupons/validate` - Validate a coupon code

- `GET /api/analytics` - Get sales analytics

## Data Storage

The application uses JSON files for data storage by default (located in the `data/` directory). This makes it easy to:
- Get started quickly without database setup
- Replace with a real database (PostgreSQL, MongoDB, etc.) by updating `lib/db.ts`

## Future Enhancements

- User authentication and accounts
- Payment gateway integration
- Email notifications
- Product reviews and ratings
- Inventory management
- Shipping integration
- Multi-currency support
- Advanced search and filters

## License

MIT

