# MyMart - E-commerce Web Application

A beautiful, responsive e-commerce website built with **React + Vite + Tailwind CSS**.

Features include category browsing, shopping cart with localStorage persistence, add/remove/update quantity, search bar, login page, and more.



## Screenshots

### Home Page
![Home Page](public/screenshots/home.png)

### Products Page
![Products Page](public/screenshots/products.png)

### Cart Page
![Cart Page](public/screenshots/cart.png)



## Features

- Fully responsive design (mobile + desktop)
- Category browsing (Men, Women, Kids, Electronics, Beauty, Shoes)
- Product cards with image, title, price & "Add to Cart" button
- Persistent shopping cart (saved in localStorage)
- Cart page with quantity controls, remove item, total calculation
- Navbar with live cart item count badge
- Search bar (redirects to search results page)
- Dummy login page
- 404 page fallback
- Clean routing with React Router v6

## Tech Stack

- **Frontend**: React (Vite), React Router v6
- **Styling**: Tailwind CSS
- **Icons**: react-icons (FaShoppingCart, FaUser, FaSearch)
- **State Management**: React Context API (for cart)
- **Persistence**: localStorage (cart items saved)
- **Images**: Local images in `/public/images` or Unsplash/Pexels
- **Build Tool**: Vite

## Project Structure
MY-ECOMMERCE/
├── public/
│   ├── images/               # category folders (men, women, kids...)
│   └── vite.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── context/
│   │   └── CartContext.jsx
│   ├── data/
│   │   └── productsData.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── Login.jsx
│   │   └── Search.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── tailwind.config.js
├── vite.config.js
└── README.md

Future Plans / To-Do

Real search with product filtering
Product details page
Checkout with dummy payment
User authentication
Backend integration (API)
Wishlist feature
Dark mode


MIT License
Made with ❤️ by Mamta