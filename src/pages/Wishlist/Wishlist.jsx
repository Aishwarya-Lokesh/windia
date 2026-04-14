import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { FiTrash2, FiShoppingCart } from 'react-icons/fi';
import { removeFromWishlist } from '../../redux/slices/wishlistSlice';
import { addToCart } from '../../redux/actions/cartActions';
import './Wishlist.css';

const Wishlist = () => {
  const dispatch = useDispatch();
  const { wishlistItems } = useSelector((state) => state.wishlist);

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
  };

  const handleRemove = (id) => {
    dispatch(removeFromWishlist(id));
  };

  return (
    <div className="wishlist-page">
      <div className="container">
        <h1>Your Wishlist</h1>
        {wishlistItems.length === 0 ? (
          <div className="empty-wishlist">
            <p>Your wishlist is empty.</p>
            <Link to="/shop" className="btn btn-primary">Browse Products</Link>
          </div>
        ) : (
          <div className="wishlist-grid">
            {wishlistItems.map((item) => (
              <div key={item._id} className="wishlist-card">
                <img src={item.image} alt={item.name} />
                <div className="wishlist-details">
                  <Link to={`/product/${item._id}`} className="item-name">{item.name}</Link>
                  <p>{item.shortDescription}</p>
                  <span className="price">₹{item.price}</span>
                  <div className="wishlist-actions">
                    <button className="btn btn-outline" onClick={() => handleAddToCart(item)}>
                      <FiShoppingCart /> Add to Cart
                    </button>
                    <button className="btn remove-btn" onClick={() => handleRemove(item._id)}>
                      <FiTrash2 /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
