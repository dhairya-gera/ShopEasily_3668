import React from "react";
import "./App.css";

function App() {
  const products = [
    { id: 1, category: "Electronics", name: "Product 1", price: "$10" },
    { id: 2, category: "Home", name: "Product 2", price: "$20" },
    { id: 3, category: "Garden", name: "Product 3", price: "$30" },
    { id: 4, category: "Sports", name: "Product 4", price: "$40" },
  ];

  return (
    <div>
      <header className="navbar">
        <div className="logo">ShopEasy</div>
        <ul className="nav-links">
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#products">Products</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
        <button className="login-btn">Login</button>
      </header>
      <section className="hero">
        <div className="hero-content">
          <h1>Find products you love</h1>
          <p>Discover our latest products at amazing prices!</p>
          <button className="shop-now-btn">Shop Now</button>
        </div>
        <div className="hero-image">
          <img src="https://via.placeholder.com/250" alt="Hero Illustration" />
        </div>
      </section>
      <section className="products-container">
        {products.map((product) => (
          <div key={product.id} className="card">
            <span className="category">{product.category}</span>
            <span className="title">{product.name}</span>
            <span className="price">{product.price}</span>
            <button className="card-btn">Buy Now</button>
          </div>
        ))}
      </section>
    </div>
  );
}

export default App;
