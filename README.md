# 🛒 LocalMart – Local Store E-commerce Platform

## 📌 Project Overview

LocalMart is a full-stack e-commerce web application developed to help customers browse products from a local store, add products to a shopping cart, and place orders online.

The application provides a simple and user-friendly shopping experience with product search, category filtering, cart management, and checkout functionality. MongoDB is used to store product and order information.

## 🎯 Project Objectives

- Develop a user-friendly online shopping platform.
- Display products dynamically from a database.
- Allow customers to search and filter products.
- Provide shopping cart functionality.
- Enable customers to place orders online.
- Store customer orders securely in MongoDB.

## ✨ Features

### 1. Product Management
- Display available products from MongoDB.
- Show product names, descriptions, prices, and images.
- Load sample products using a database seeding script.

### 2. Product Search
- Search products by name.
- Display matching products dynamically.

### 3. Category Filtering
- Filter products by category.
- Available categories include:
  - Fruits
  - Vegetables
  - Dairy
  - Bakery
  - Beverages
  - All Products

### 4. Shopping Cart
- Add products to the cart.
- Increase and decrease product quantities.
- Remove products from the cart.
- Automatically calculate the total price.
- Save cart information using browser local storage.

### 5. Checkout
- Enter customer name.
- Enter phone number.
- Enter delivery address.
- Submit orders through the backend.
- Display order confirmation.

### 6. Database Integration
- Store product information in MongoDB.
- Store customer orders in MongoDB.
- Use Mongoose for database operations.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Website styling |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | Database management |
| dotenv | Environment variables |
| CORS | Cross-origin resource sharing |

## 📂 Project Structure

```text
local-store-ecommerce/
│
├── backend/
│   ├── models/
│   │   ├── Product.js
│   │   └── Order.js
│   │
│   ├── server.js
│   └── seed.js
│
├── frontend/
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   └── app.js
│   │
│   └── index.html
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Install the following before running the project:

- Node.js
- npm
- MongoDB Atlas account
- Visual Studio Code (recommended)

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project folder:

```bash
cd local-store-ecommerce
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file in the root project folder.

Add the following configuration:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the MongoDB connection string with your own MongoDB Atlas connection URL.

**Note:** Never upload your `.env` file or database credentials to GitHub.

### Step 4: Add Sample Products

Run the following command to insert sample products into MongoDB:

```bash
npm run seed
```

### Step 5: Start the Backend Server

```bash
npm run dev
```

Expected terminal output:

```text
MongoDB Connected Successfully!
Server running on port 5000
```

### Step 6: Open the Application

Open your browser and visit:

```text
http://localhost:5000
```

The LocalMart homepage will be displayed.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend server status |
| GET | `/api/products` | Retrieve all products |
| POST | `/api/orders` | Place a customer order |

### Example Health Check Response

```json
{
  "success": true,
  "message": "Local Store API is running"
}
```

## 🗄️ Database Collections

The application uses MongoDB with the following collections:

### Products Collection

Stores:
- Product name
- Description
- Price
- Category
- Image
- Stock quantity

### Orders Collection

Stores:
- Customer name
- Phone number
- Delivery address
- Ordered products
- Quantity
- Total amount
- Order status

## 🧪 Testing

The following functionalities were tested:

- Product display from MongoDB.
- Product search.
- Category filtering.
- Adding products to cart.
- Increasing and decreasing quantities.
- Removing products from cart.
- Automatic cart total calculation.
- Customer checkout.
- Order submission.
- Order storage in MongoDB Atlas.

## 🔒 Security and Configuration

- Environment variables are stored in `.env`.
- `.env` is excluded from GitHub using `.gitignore`.
- `node_modules` is excluded from the repository.
- Dependencies can be installed using `npm install`.

## 🚀 Future Enhancements

- User registration and login.
- Admin dashboard for product management.
- Online payment integration.
- Order tracking.
- Product stock management.
- Order history for customers.
- Responsive improvements for mobile devices.

## 👨‍💻 Project Information

**Project Name:** LocalMart – Local Store E-commerce Platform

**Project Type:** Full Stack Web Development

**Frontend:** HTML, CSS, JavaScript

**Backend:** Node.js and Express.js

**Database:** MongoDB

**Version:** 1.0.0

## 🏁 Conclusion

LocalMart demonstrates the development of a full-stack e-commerce application using modern web technologies. It provides essential online shopping functionalities, including product browsing, searching, filtering, cart management, and order placement.

The project helped demonstrate practical knowledge of frontend development, backend API creation, database integration, and full-stack application development.

---

**Thank you for visiting LocalMart!** 🛒
