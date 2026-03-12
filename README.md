# Store Management API

A RESTful API built with **Node.js**, **Express**, and **MongoDB** for managing retail store inventory.

## 📦 Tech Stack
- Node.js + Express.js
- MongoDB + Mongoose
- dotenv for environment variables
- CORS enabled

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB Atlas account or local MongoDB

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/store-management-api.git
cd store-management-api

# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Edit .env with your MongoDB URI

# Start the server
npm start

# Development mode (with nodemon)
npm run dev
```

## 🔧 Environment Variables

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/storemanagement
NODE_ENV=development
```

## 📋 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/products` | Add a new product |
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get product by ID |
| PUT | `/products/:id` | Update product details |
| DELETE | `/products/:id` | Delete a product |
| GET | `/products/search?name=xyz` | Search by product name |
| GET | `/products/category?cat=xyz` | Filter by category |

## 📦 Product Schema

```json
{
  "productName": "String (required)",
  "productCode": "String (required, unique)",
  "category": "Electronics | Clothing | Food | Furniture | Other",
  "supplierName": "String (required)",
  "quantityInStock": "Number (>= 0)",
  "reorderLevel": "Number (> 0)",
  "unitPrice": "Number (> 0)",
  "manufactureDate": "Date",
  "productType": "Perishable | Non-Perishable",
  "status": "Available | Out of Stock (default: Available)"
}
```

## 📡 HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

## 🌐 Deployment
- **GitHub**: https://github.com/<your-username>/store-management-api
- **Render**: https://store-management-api.onrender.com
