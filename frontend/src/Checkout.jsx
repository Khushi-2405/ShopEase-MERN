import React, { useState } from "react";
import API from "./api";
function Checkout({ cartItems,onOrderSuccess }) {
  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const handleOrder = async (e) => {
    e.preventDefault();
  const cart = cartItems;
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    const totalAmount = cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
    try {
      const response = await API.post("/orders/add", {
        customerName,
        email,
        phone,
        address: `${address}, ${city}`,
        products: cart.map((item) => ({
          productId: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        totalAmount
      });
      alert(response.data.message || "Order placed successfully!");
      localStorage.removeItem("cartItems");
      onOrderSuccess();
      setCustomerName("");
      setEmail("");
      setPhone("");
      setAddress("");
      setCity("");
    } catch (error) {
      alert(
        error.response?.data?.message || "Order placement failed!"
      );
    }
  };
  return (
    <div className="checkout-container">
      <h1>Checkout</h1>
      <form onSubmit={handleOrder}>
        <input
          type="text"
          placeholder="Full Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
        <textarea
          placeholder="Full Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        ></textarea>
        <input
          type="text"
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          required
        />
        <button type="submit">
          Place Order
        </button>
      </form>
    </div>
  );
}
export default Checkout;