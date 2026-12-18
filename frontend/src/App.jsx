import './App.css';
import ProductDetails from './ProductDetails';
import Checkout from './Checkout';
import { useState, useEffect } from 'react';
import API from './api';
import Login from './Login';
import Register from './Register';

const shoeVarieties = [
  {
    id: "shoe-1",
    name: "Nike Running Shoes",
    price: 2499,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: "shoe-2",
    name: "Adidas Sports Shoes",
    price: 2999,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500"
  },
  {
    id: "shoe-3",
    name: "Casual Sneakers",
    price: 1799,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500"
  },
  {
    id: "shoe-4",
    name: "White Sneakers",
    price: 1999,
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=500"
  }
];

function App() {

  const [showCheckout, setShowCheckout] = useState(false);

  const [cartItems, setCartItems] = useState(() =>
    JSON.parse(localStorage.getItem("cartItems") || "[]")
  );

  const [products, setProducts] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [search, setSearch] = useState('');
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const updateQuantity = (id, change) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + change }
          : item
      ).filter((item) => item.quantity > 0)
    );
  };

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products");

        const formattedProducts = response.data.map((product) => ({
          ...product,
          id: product._id
        }));

        setProducts(formattedProducts);
      } catch (error) {
        console.log("Products fetching error:", error);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {showCheckout && (
        <Checkout
          cartItems={cartItems}
          onOrderSuccess={() => {
            setCartItems([]);
            setShowCheckout(false);
          }}
        />
      )}

      <nav className="navbar">
        <h2>ShopEase</h2>

        <div className="nav-links">
          <a href="/">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>

          <button onClick={() => {
            setShowLogin(true);
            setShowRegister(false);
            setShowCheckout(false);
          }}>
            Login
          </button>

          <button onClick={() => {
            setShowRegister(true);
            setShowLogin(false);
            setShowCheckout(false);
          }}>
            Register
          </button>

          <button onClick={() => setShowCart(!showCart)}>
            Cart 🛒 ({cartItems.reduce((total, item) => total + item.quantity, 0)})
          </button>
        </div>
      </nav>

      {showLogin && <Login />}
      {showRegister && <Register />}

      {selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          onBack={() => setSelectedProduct(null)}
        />
      )}

      <section className="hero">
        <div>
          <h1>Welcome to ShopEase</h1>
          <p>Discover amazing products at the best prices.</p>
          <button onClick={() => {
            setSelectedCategory("");
            document.getElementById("products")?.scrollIntoView();
          }}>
            Shop Now
          </button>
        </div>
      </section>

      <section id="products" className="products">
        <h2>Our Products</h2>
        <p>Explore our latest collection.</p>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-box"
        />

        {selectedCategory === "shoes" ? (
          <>
            <h2>Our Shoes Collection 👟</h2>

            <button onClick={() => setSelectedCategory("")}>
              ← Back to Products
            </button>

            <div className="product-container">
              {shoeVarieties.map((shoe) => (
                <div className="product-card" key={shoe.id}>
                  <img
                    src={shoe.image}
                    alt={shoe.name}
                    style={{
                      width: "100%",
                      height: "200px",
                      objectFit: "cover"
                    }}
                  />

                  <h3>{shoe.name}</h3>
                  <p>₹{shoe.price}</p>

                  <button onClick={() => addToCart(shoe)}>
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="product-container">
            {filteredProducts.map((product) => (
              <div className="product-card" key={product.id}>

                <img
                  src={
                    product.name.toLowerCase().includes("headphone")
                      ? "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
                      : product.name.toLowerCase().includes("watch")
                      ? "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
                      : product.name.toLowerCase().includes("shoe")
                      ? "https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg"
                      : "https://placehold.co/300x200"
                  }
                  alt={product.name}
                />

                <h3
                  onClick={() => {
                    if (product.name.toLowerCase().includes("shoe")) {
                      setSelectedCategory("shoes");
                    } else {
                      setSelectedProduct(product);
                    }
                  }}
                  style={{ cursor: "pointer" }}
                >
                  {product.name}
                </h3>

                <p>₹{product.price}</p>

                <button onClick={() => addToCart(product)}>
                  Add to Cart
                </button>

                <button onClick={() => setSelectedProduct(product)}>
                  View Details
                </button>

              </div>
            ))}

            {filteredProducts.length === 0 && (
              <p>No products found!</p>
            )}
          </div>
        )}
      </section>

      {showCart && (
        <section className="products">
          <h2>My Shopping Cart 🛒</h2>

          {cartItems.length === 0 ? (
            <p>Your cart is empty!</p>
          ) : (
            <>
              {cartItems.map((item) => (
                <div key={item.id}>
                  <h3>{item.name}</h3>
                  <p>Price: ₹{item.price}</p>

                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item.id, -1)}>
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => updateQuantity(item.id, 1)}>
                      +
                    </button>
                  </div>

                  <p>
                    Subtotal: ₹{item.price * item.quantity}
                  </p>

                  <button onClick={() => removeFromCart(item.id)}>
                    Remove
                  </button>
                </div>
              ))}

              <h2>Total: ₹{totalAmount}</h2>

              <button
                className="checkout-btn"
                onClick={() => setShowCheckout(true)}
              >
                Proceed to Checkout
              </button>
            </>
          )}
        </section>
      )}

      <footer id="contact">
        <p>© 2026 ShopEase. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default App;