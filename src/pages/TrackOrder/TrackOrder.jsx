import React, { useState } from 'react';
import { FiMapPin, FiClock, FiTruck, FiCheckCircle } from 'react-icons/fi';
import './TrackOrder.css';

const steps = [
  { label: 'Order Received', icon: FiCheckCircle },
  { label: 'Packed', icon: FiTruck },
  { label: 'Shipped', icon: FiMapPin },
  { label: 'Out for Delivery', icon: FiClock },
];

const TrackOrder = () => {
  const [orderId, setOrderId] = useState('');
  const [status, setStatus] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!orderId.trim()) return;
    setSubmitted(true);
    setStatus('Shipped');
  };

  return (
    <div className="track-order-page">
      <div className="container track-order-grid">
        <section className="track-order-hero">
          <span className="section-label">Track Order</span>
          <h1>Know where your WIN-DIA delivery is right now.</h1>
          <p>Enter your order number and follow the latest shipment updates in real time.</p>
          <form className="track-form" onSubmit={handleSubmit}>
            <label>
              Order Number
              <input
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="e.g. WND123456"
              />
            </label>
            <button type="submit" className="btn btn-primary">
              Track My Order
            </button>
          </form>
        </section>

        <aside className="track-order-status">
          <div className="status-card">
            <h2>Today&apos;s Update</h2>
            <p>{submitted ? `Order ${orderId} is currently ${status}.` : 'Enter an order number to see tracking updates.'}</p>
          </div>

          <div className="tracking-steps">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const active = submitted ? index <= steps.findIndex((item) => item.label === status) : false;
              return (
                <div key={step.label} className={`tracking-step ${active ? 'active' : ''}`}>
                  <div className="step-icon">
                    <Icon />
                  </div>
                  <div>
                    <h3>{step.label}</h3>
                    <p>{active ? 'Completed' : 'Pending'}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default TrackOrder;

