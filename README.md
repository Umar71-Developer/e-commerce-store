# CodeAlpha E-Commerce Store

A simple full-stack e-commerce web application developed as part of the CodeAlpha Internship Program.

The application allows users to browse products, view product details, register and log in, manage a shopping cart, place orders, and view their previous purchases.

## Features

- User registration and login
- Secure password hashing using bcryptjs
- JWT-based authentication
- User logout
- Product listing
- Individual product details
- Shopping cart functionality
- Add and remove products from cart
- Update product quantities
- Checkout and order placement
- Automatic stock reduction after successful orders
- My Orders page with product images
- MongoDB database integration
- Responsive user interface

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas
- Mongoose

### Authentication and Security
- bcryptjs
- JSON Web Token (JWT)
- CORS

## Project Structure

```text
codealpha-ecommerce/
│
├── frontend/
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   ├── cart.js
│   │   ├── cart-page.js
│   │   ├── products.js
│   │   ├── product-details.js
│   │   ├── login.js
│   │   ├── register.js
│   │   ├── logout.js
│   │   └── my-orders.js
│   │
│   ├── index.html
│   ├── cart.html
│   ├── product-details.html
│   ├── login.html
│   ├── register.html
│   └── my-orders.html
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   └── orderRoutes.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   └── orderController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── .env
│   └── server.js
│
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Umar71-Developer/e-commerce-store.git
```

### 2. Open the project directory

```bash
cd codealpha-ecommerce
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `backend` folder.

Add the following variables:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
JWT_SECRET=YOUR_SECRET_KEY
```

Replace the placeholder values with your own MongoDB connection string and a strong private JWT secret.

**Never upload your real `.env` file or database credentials to GitHub.**

### 5. Start the backend server

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:5000
```

### 6. Open the frontend

Open `frontend/index.html` using the VS Code Live Server extension.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in a user |

### Products

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product details |
| POST | `/api/products` | Add a product |

### Orders

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/orders` | Place a new order |
| GET | `/api/orders/my-orders` | Get logged-in user's orders |

Protected order endpoints require a valid JWT Bearer token.

## Database

The application uses MongoDB Atlas to store:

- User information
- Product information
- Customer orders

Passwords are hashed before being stored in the database.

## Testing

The following functionality has been tested:

- User registration and login
- Authentication and invalid login handling
- Product retrieval and product details
- Shopping cart operations
- Order placement and stock reduction
- Retrieving previous orders
- Protected order routes
- Frontend checkout
- Product images in order history
- Logout functionality

## Author

Developed as part of the **CodeAlpha Internship Program**.

## License

This project was developed for educational and internship purposes.