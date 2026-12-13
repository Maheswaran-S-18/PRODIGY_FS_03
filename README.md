# LocalMart – Local Store E-commerce Platform

## Project Overview
LocalMart is a full-stack e-commerce web application that allows customers to browse local store products, search and filter products, add items to a shopping cart, and place orders online.

## Features
- Display products from MongoDB.
- Search products by name.
- Filter products by category.
- Add products to cart.
- Increase and decrease product quantities.
- Calculate cart total automatically.
- Checkout with customer details.
- Store customer orders in MongoDB.

## Technologies Used
- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure
```text
local-store-ecommerce/
├── backend/
│   ├── models/
│   │   ├── Product.js
│   │   └── Order.js
│   ├── server.js
│   └── seed.js
├── frontend/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── app.js
│   └── index.html
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

1. Clone or download the repository.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

4. Add sample products:

```bash
npm run seed
```

5. Start the application:

```bash
npm run dev
```

6. Open in your browser:

```text
http://localhost:5000
```

## Database Collections
- Products
- Orders

## Testing
The application was tested for product display, search, category filtering, shopping cart operations, checkout, and MongoDB order storage.

## Author
LocalMart Project
