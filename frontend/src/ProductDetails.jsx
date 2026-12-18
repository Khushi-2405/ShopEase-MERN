import React from "react";

function ProductDetails({ product, onBack }) {

  const name = product.name.toLowerCase();

  let variants = [];

  if (name.includes("shoe")) {
    variants = [
      {
        name: "Running Shoes",
        price: 1299,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
      },
      {
        name: "Casual Shoes",
        price: 999,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500"
      },
      {
        name: "Sports Shoes",
        price: 1599,
        image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500"
      }
    ];
  }

  else if (name.includes("headphone")) {
    variants = [
      {
        name: "Wireless Headphones",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
      },
      {
        name: "Bluetooth Headphones",
        price: 1799,
        image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=500"
      },
      {
        name: "Premium Headphones",
        price: 2299,
        image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500"
      }
    ];
  }

  else if (name.includes("watch")) {
    variants = [
      {
        name: "Smart Watch",
        price: 1999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
      },
      {
        name: "Digital Watch",
        price: 1499,
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500"
      },
      {
        name: "Premium Watch",
        price: 2499,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500"
      }
    ];
  }

  return (
    <div className="product-details">

      <button onClick={onBack}>
        ← Back to Products
      </button>

      <h1>{product.name} Collection</h1>

      <p>Choose your favourite product from our collection!</p>

      <div className="product-container">

        {variants.map((item, index) => (
          <div className="product-card" key={index}>

            <img
              src={item.image}
              alt={item.name}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover"
              }}
            />

            <h3>{item.name}</h3>

            <h4>Price: ₹{item.price}</h4>

          </div>
        ))}

      </div>

    </div>
  );
}

export default ProductDetails;