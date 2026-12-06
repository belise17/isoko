# 🛍️ Isoko – Rwanda's Online Market

**Isoko** is a modern online marketplace demo built with React. It allows users to browse grocery products, add items to a shopping cart, update quantities, and manage their basket easily.

The project focuses on creating a simple, responsive, and user-friendly shopping experience.

## ✨ Features

- Browse grocery products.
- View product images and details.
- Add products to the shopping cart.
- Increase or decrease product quantities.
- Remove products from the cart.
- View the total number of items in the cart.
- Calculate the cart total.
- Save cart data in the browser using Local Storage.
- Responsive design for different screen sizes.
- Loading and error handling for product data.

## 🛠️ Technologies Used

- **React** – Building the user interface.
- **Vite** – Development server and build tool.
- **Tailwind CSS** – Styling and responsive layouts.
- **Redux Toolkit** – Managing shopping cart state.
- **React Redux** – Connecting Redux to React components.
- **TanStack Query** – Managing server data and fetching products.
- **Axios** – Making API requests.
- **Lucide React** – Icons.
- **DummyJSON API** – Providing demo grocery products.

## 📁 Project Structure

```text
isoko-redux-cart/
│
├── public/
├── src/
│   ├── api/
│   │   ├── client.js
│   │   └── products.js
│   │
│   ├── app/
│   │   └── store.js
│   │
│   ├── components/
│   │   └── Header.jsx
│   │
│   ├── features/
│   │   ├── cart/
│   │   │   ├── cartSlice.js
│   │   │   └── CartDrawer.jsx
│   │   │
│   │   ├── products/
│   │   │   └── ProductGrid.jsx
│   │   │
│   │   └── ui/
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── isoko.avif
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

*Note: The folder structure above is a guide. Adjust it to match the actual files in your project.*

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/belise17/isoko.git
```

### 2. Open the project folder

```bash
cd isoko-redux-cart
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the application

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## 🌐 API

The application uses the DummyJSON API to retrieve grocery products.

API base URL:

https://dummyjson.com

Grocery products endpoint:

https://dummyjson.com/products/category/groceries

## 🛒 Shopping Cart

The shopping cart is managed using Redux Toolkit.

Cart information is saved in the browser's Local Storage, allowing cart items to remain available after refreshing the page in the same browser.

## 🎨 Design

Isoko uses a clean marketplace-inspired design with:

- Deep green as the primary brand color.
- Warm gold accents.
- Product images.
- Responsive product layouts.
- A shopping cart drawer.

## 📌 Project Status

**Status:** Development demo

This project demonstrates frontend development, API integration, state management, and responsive UI design.

## 👩‍💻 Author

**Belise Uwase**

Built with React, Redux Toolkit, TanStack Query, and Tailwind CSS.

---

*Isoko – Rwanda's Online Market. Good things. Right to you.*