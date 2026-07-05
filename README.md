# 💊 Medical Shop Management System

A full-stack **Medical Shop Management System** that enables users to browse medicines, purchase them online, and make secure payments through the **Razorpay Payment Gateway**. The application provides an intuitive shopping experience for customers while offering efficient product and order management for administrators.

---

## 🚀 Features

### 👤 User Features

* User Registration & Login
* Secure Authentication
* Browse Medicines by Category
* Search Medicines
* View Medicine Details
* Add Medicines to Cart
* Update Cart Quantity
* Remove Items from Cart
* Place Orders Online
* Secure Online Payment using Razorpay
* Order Confirmation
* View Order History
* Responsive Design for Mobile & Desktop

### 🔐 Admin Features

* Admin Login
* Dashboard
* Add New Medicines
* Update Medicine Details
* Delete Medicines
* Manage Categories
* View Customer Orders
* Update Order Status
* Inventory Management
* Manage Users

---

## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3
* Bootstrap 5
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Payment Gateway

* Razorpay

### Authentication

* JWT (JSON Web Token)
* bcrypt.js

---

## 📂 Project Structure

```
Medical_shop/
│
├── frontend/
│   ├── css/
│   ├── js/
│   ├── images/
│   └── index.html
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
├── .env
├── README.md
└── package.json
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/mdshanansari786786-coder/Medical_shop.git
```

### 2. Navigate to the Project Folder

```bash
cd Medical_shop
```

### 3. Install Dependencies

Backend

```bash
cd backend
npm install
```

Frontend (if applicable)

```bash
cd frontend
npm install
```

---

## ▶️ Run the Project

### Start Backend

```bash
npm start
```

or

```bash
nodemon server.js
```

### Start Frontend

Open the frontend in your browser or run:

```bash
npm run dev
```

(if using Vite)

---

## 🔑 Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

RAZORPAY_KEY_ID=your_razorpay_key

RAZORPAY_KEY_SECRET=your_razorpay_secret
```

---

## 💳 Razorpay Payment Integration

This project integrates the Razorpay Payment Gateway to provide secure online transactions.

Features include:

* Secure Checkout
* Online Payment Processing
* Order Verification
* Payment Confirmation
* Transaction Security

---

## 📸 Screenshots

Add screenshots of the following pages:

* Home Page
* Login Page
* Registration Page
* Medicine Listing
* Medicine Details
* Shopping Cart
* Checkout Page
* Razorpay Payment
* Order Success Page
* Admin Dashboard

---

## 🔒 Security

* Password Encryption using bcrypt
* JWT Authentication
* Protected Admin Routes
* Input Validation
* Secure Payment Verification

---

## 🌟 Future Enhancements

* Email Notifications
* Prescription Upload
* Live Order Tracking
* Wishlist
* Medicine Recommendations
* Invoice Download (PDF)
* Coupon & Discount System
* Multi-Role Authentication
* Stock Alerts
* Customer Reviews
* Dark Mode

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push the branch.
5. Open a Pull Request.

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Md Shan Ansari**

* GitHub: https://github.com/mdshanansari786786-coder

---

### ⭐ If you found this project helpful, please give it a Star on GitHub!
