# AffiTrack Backend API Documentation

## Authentication
### Register
`POST /auth/register`
- Body: `{ name, email, password, role: "SELLER" | "MARKETER" }`
- Response: `201 Created` with user and token.

### Login
`POST /auth/login`
- Body: `{ email, password }`
- Response: `200 OK` with user and token.

## Seller APIs
### Create Product
`POST /products`
- Auth: Bearer Token (Seller only)
- Body: `{ name, description?, price, imageUrl? }`

### Create Affiliate Link
`POST /seller/affiliate-link`
- Auth: Bearer Token (Seller only)
- Body: `{ marketerId, productId }`

### Dashboard Overview
`GET /seller/analytics/overview`
- Auth: Bearer Token (Seller only)

### Marketer Performance
`GET /seller/analytics/marketer/:id`
- Auth: Bearer Token (Seller only)

## Marketer APIs
### Dashboard
`GET /marketer/dashboard`
- Auth: Bearer Token (Marketer only)

### My Products
`GET /marketer/products`
- Auth: Bearer Token (Marketer only)

## Tracking APIs (Public)
### Visit
`GET /track/visit?id=PRODUCT_ID&m=MARKETER_ID`

### Add to Cart
`POST /track/add-to-cart`
- Body: `{ marketer_id, product_id }`

### Purchase
`POST /track/purchase`
- Body: `{ marketer_id, product_id, order_id, amount }`
