import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { FiTrash2 } from 'react-icons/fi';
import { removeFromCartAction, updateCartQuantity } from '../../redux/actions/cartActions';
import './Cart.css';

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cartItems } = useSelector((state) => state.cart);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleRemove = (id) => {
    dispatch(removeFromCartAction(id));
  };

  const handleQtyChange = (id, qty) => {
    dispatch(updateCartQuantity(id, Number(qty)));
  };

  return (
    <div className="cart-page">
      <div className="container">
        <h1>Shopping Cart</h1>
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty.</p>
            <Link to="/shop" className="btn btn-primary">Continue Shopping</Link>
          </div>
        ) : (
          <div className="cart-grid">
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item._id} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="item-details">
                    <Link to={`/product/${item._id}`} className="item-name">{item.name}</Link>
                    <p>{item.shortDescription}</p>
                    <span className="item-price">₹{item.price}</span>
                    <div className="item-controls">
                      <label>
                        Qty
                        <select value={item.qty} onChange={(e) => handleQtyChange(item._id, e.target.value)}>
                          {[...Array(Math.max(item.countInStock, 5)).keys()].map((x) => (
                            <option key={x + 1} value={x + 1}>{x + 1}</option>
                          ))}
                        </select>
                      </label>
                      <button className="remove-btn" onClick={() => handleRemove(item._id)}>
                        <FiTrash2 /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="cart-summary">
              <h2>Order Summary</h2>
              <div className="summary-line">
                <span>Items</span>
                <span>{cartItems.reduce((sum, item) => sum + item.qty, 0)}</span>
              </div>
              <div className="summary-line">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
              <button className="btn btn-primary" onClick={() => navigate('/checkout')}>
                Proceed to Checkout
              </button>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
