import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import './Checkout.css';

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems } = useSelector((state) => state.cart);
  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/track-order');
  };

  return (
    <div className="checkout-page">
      <div className="container">
        <div className="checkout-grid">
          <section className="checkout-form-section">
            <span className="section-label">Checkout</span>
            <h1>Secure Shipping Information</h1>
            <form className="checkout-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <label>
                  Full Name
                  <input name="name" value={form.name} onChange={handleChange} required />
                </label>
                <label>
                  Email Address
                  <input name="email" type="email" value={form.email} onChange={handleChange} required />
                </label>
              </div>
              <div className="form-row">
                <label>
                  Phone Number
                  <input name="phone" type="tel" value={form.phone} onChange={handleChange} required />
                </label>
                <label>
                  Postal Code
                  <input name="postalCode" value={form.postalCode} onChange={handleChange} required />
                </label>
              </div>
              <label>
                Shipping Address
                <textarea name="address" value={form.address} onChange={handleChange} required />
              </label>
              <div className="form-row">
                <label>
                  City
                  <input name="city" value={form.city} onChange={handleChange} required />
                </label>
                <label>
                  State
                  <input name="state" value={form.state} onChange={handleChange} required />
                </label>
              </div>
              <button type="submit" className="btn btn-primary">
                Place Order
              </button>
            </form>
          </section>

          <aside className="checkout-summary">
            <span className="section-label">Order Summary</span>
            <h2>{cartItems.length} items in cart</h2>
            <div className="summary-details">
              {cartItems.map((item) => (
                <div key={item._id} className="summary-item">
                  <span>{item.name}</span>
                  <strong>₹{(item.price * item.qty).toFixed(2)}</strong>
                </div>
              ))}
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
            <p className="checkout-note">After placing your order you will receive a confirmation and tracking details.</p>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
