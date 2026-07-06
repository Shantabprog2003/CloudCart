Overview
CloudCart X is a modern full-stack e-commerce platform designed using the MERN stack and cloud-native architecture principles. The system provides a seamless online shopping experience for customers while offering powerful administration tools for product, order, and user management.
The platform is built with scalability, security, and maintainability in mind and demonstrates real-world software engineering practices including authentication, payment processing, cloud deployment, CI/CD, and containerization.

Key Features
Customer Features
User Registration & Login
Secure JWT Authentication
Browse Products
Product Search & Filtering
Shopping Cart Management
Wishlist Management
Stripe Payment Integration
Order Placement & Tracking
Order History
User Profile Management
Fully Responsive UI
👨‍💼 Admin Features
Admin Authentication
Product Management (Create, Update, Delete)
Product Inventory Control
Order Monitoring & Status Updates
Customer Management
Revenue Dashboard
Sales Analytics
Product Image Upload
User Management
🛠 Technology Stack
Frontend
React.js
React Router DOM
Axios
Tailwind CSS
Recharts
Backend
Node.js
Express.js
MongoDB
Mongoose
JWT Authentication
bcryptjs
Multer
Cloudinary
Stripe API
DevOps & Cloud
Docker
Docker Compose
Microsoft Azure
Azure Virtual Machines
Azure Load Balancer
GitHub Actions CI/CD
📂 Project Structure
CloudCart X
│
├── backend
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── controllers
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── docker-compose.yml
├── README.md
└── screenshots
⚙️ Installation Guide
1. Clone Repository
git clone <repository-url>
cd CloudCart-X
🔧 Backend Setup

Navigate to backend:

cd backend

Install dependencies:

npm install

Create .env file:

MONGO_URI=mongodb://127.0.0.1:27017/cloudcart
JWT_SECRET=your_secret_key
STRIPE_SECRET_KEY=your_stripe_key

Start backend server:

npm run dev

Backend URL:

http://localhost:8000
💻 Frontend Setup

Navigate to frontend:

cd frontend

Install dependencies:

npm install

Install additional packages:

npm install axios react-router-dom recharts

Start frontend:

npm run dev

Frontend URL:

http://localhost:5173
🗄 Database Configuration
Option 1 – Local MongoDB

Install MongoDB Community Edition and use:

MONGO_URI=mongodb://127.0.0.1:27017/cloudcart
Option 2 – MongoDB Atlas
Create Cluster
Create Database User
Configure Network Access
Obtain Connection String

Example:

MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/cloudcart
🔑 Default Admin Account

Register using:

Email: superadmin@admin.com
Password: admin123

This account is automatically assigned:

Role: Admin
📡 REST API Endpoints
Authentication
POST /api/auth/register
POST /api/auth/login
Products
GET    /api/products
POST   /api/products/add
PUT    /api/products/:id
DELETE /api/products/:id
Cart
POST   /api/cart/add
GET    /api/cart/:userId
PUT    /api/cart/increase/:id
PUT    /api/cart/decrease/:id
DELETE /api/cart/:id
Wishlist
POST /api/wishlist/add
GET  /api/wishlist/:userId
Orders
POST /api/orders/create
GET  /api/orders/:userId
GET  /api/orders/all
User Management
GET    /api/users
DELETE /api/users/:id
💳 Stripe Integration

Backend:

npm install stripe

Frontend:

npm install @stripe/stripe-js

Configure Stripe keys in .env.

🐳 Docker Deployment

Build and run containers:

docker-compose up 