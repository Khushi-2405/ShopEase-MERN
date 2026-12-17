import React from "react";

function ProductDetails({ product, onBack }) {
  return (
    <div className="product-details">
      <h1>Product Details</h1>

      <h2>{product.name}</h2>

      <h3>Price: ₹{product.price}</h3>

      <p>
        Enjoy shopping with ShopEase.
        This product is available to order.
      </p>

      <button onClick={onBack}>
        Back to Products
      </button>
    </div>
  );
}

export default ProductDetails;