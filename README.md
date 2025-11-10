# Capstone 3: Full-Stack E-Commerce Web Application

A complete full-stack e-commerce platform developed as part of Capstone 3 for Zuitt.  
The project features both **user** and **admin** functionalities, including authentication, product catalog management, cart operations, and order tracking — all powered by a RESTful API hosted on AWS.

---

## Table of Contents
- [Overview](#overview)
- [Passing Criteria](#passing-criteria)
- [Page Endpoints](#page-endpoints)
- [Core Pages and Functionality](#core-pages-and-functionality)
- [Admin Dashboard](#admin-dashboard)
- [Hosting Setup](#hosting-setup)
- [Stretch Goals](#stretch-goals)
- [Tech Stack](#tech-stack)
- [Installation and Setup](#installation-and-setup)
- [Author](#author)

---

## Overview
The **E-Commerce Web App** is a single-page application (SPA) designed to simulate an online retail system.  
Users can register, browse products, manage their cart, and place orders. Admins can manage product listings, view all orders, and control product availability.

---

## Passing Criteria
- All listed requirements are fully implemented and working.
- Capstone project must be **hosted via AWS**.
- Proper routing and dynamic rendering based on user roles.
- Register/Login pages are restricted for authenticated users.
- Admin users cannot add products to cart.

---

## Page Endpoints

| Endpoint | Description |
|-----------|--------------|
| `/register` | User registration page |
| `/login` | User login page |
| `/products` | Public product catalog (User accessible) |
| `/products` | Admin dashboard (Admin accessible) |
| `/cart` | User cart view |

---

## Core Pages and Functionality

### 1. Register Page
- Proper form validation (all fields required, matching passwords).
- Fields: **First Name, Last Name, Email, Mobile Number (11 digits), Password, Verify Password**.
- Redirects to login page upon successful registration.

### 2. Login Page
- Authenticates user credentials.
- Redirects to Home or Product Catalog page on success.

### 3. Products Catalog Page
- Displays all active products using **Bootstrap Cards**.
- “Details” button opens single product view.
- Functions:
  - Retrieve all active products.
  - Retrieve a single product.
  - Add to cart (non-admin).

### 4. Product Details & Cart View
#### Product Details
- Shows product name, description, price, quantity input, and **Add to Cart** button.
- Displays “Added to Cart” success message after adding an item.

#### Cart View
- Displays all items added by user in a table format:
  - Columns: Name, Price, Quantity (with increment/decrement), Subtotal.
- Functionalities:
  - Add to cart
  - Get all cart items
  - Update item quantity
  - Remove individual items
  - Clear cart
  - View subtotal and total price
  - Checkout order (create new order for user)

---

## Admin Dashboard
Accessible via `/products` when logged in as an **Admin**.

### Features:
- Retrieve list of all products (active/inactive)
- Create new products
- Update product information
- Deactivate/reactivate products
- View all user orders

### Display:
- Table format with columns: **Name**, **Description**, **Price**, **Availability**, **Actions**

### Buttons:
| Button | Function |
|---------|-----------|
| Add Product | Create new product |
| Orders | View all user orders |
| Update | Modify product information |
| Disable | Deactivate product |
| Activate | Reactivate product |

---

## Order History

### User Order History
- Displays list of user’s previous orders with purchase dates and order details.  

### Admin Order History
- Admin can view **all orders made by all users**, grouped by user email.

Author

1. Richard De Los Trinos
2. Rydel Anne Laforteza