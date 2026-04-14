import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FiFilter, FiX, FiGrid, FiList } from 'react-icons/fi';
import ProductCard from '../../components/ProductCard/ProductCard';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import { fetchProducts } from '../../redux/actions/productActions';
import './Shop.css';

const Shop = () => {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.products);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [filters, setFilters] = useState({
    flavor: [],
    priceRange: { min: 0, max: 500 },
    dietary: [],
    sortBy: 'featured',
  });

  const flavors = ['Curry Leaves', 'Methi', 'Garlic', 'Moringa'];
  const dietaryOptions = ['Gluten-Free', 'Vegan', 'Low GI'];

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  useEffect(() => {
    let filtered = [...products];

    if (filters.flavor.length > 0) {
      filtered = filtered.filter((product) =>
        filters.flavor.some((flavor) => product.name.includes(flavor))
      );
    }

    filtered = filtered.filter(
      (product) =>
        product.price >= filters.priceRange.min &&
        product.price <= filters.priceRange.max
    );

    if (filters.dietary.length > 0) {
      filtered = filtered.filter((product) =>
        filters.dietary.every((pref) => {
          if (pref === 'Gluten-Free') return product.isGlutenFree;
          if (pref === 'Vegan') return product.isVegan;
          if (pref === 'Low GI') return product.isLowGI;
          return true;
        })
      );
    }

    switch (filters.sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    setFilteredProducts(filtered);
  }, [products, filters]);

  const handleFlavorChange = (flavor) => {
    setFilters((prev) => ({
      ...prev,
      flavor: prev.flavor.includes(flavor)
        ? prev.flavor.filter((f) => f !== flavor)
        : [...prev.flavor, flavor],
    }));
  };

  const handleDietaryChange = (option) => {
    setFilters((prev) => ({
      ...prev,
      dietary: prev.dietary.includes(option)
        ? prev.dietary.filter((d) => d !== option)
        : [...prev.dietary, option],
    }));
  };

  const clearFilters = () => {
    setFilters({
      flavor: [],
      priceRange: { min: 0, max: 500 },
      dietary: [],
      sortBy: 'featured',
    });
  };

  return (
    <div className="shop-page">
      <section className="shop-header">
        <div className="container">
          <h1>Our Khakhras</h1>
          <p>Discover the perfect blend of taste and nutrition</p>
        </div>
      </section>

      <div className="container">
        <div className="shop-content">
          <aside className={`filter-sidebar ${showFilters ? 'active' : ''}`}>
            <div className="filter-header">
              <h3>Filters</h3>
              <button className="close-filters" onClick={() => setShowFilters(false)}>
                <FiX />
              </button>
            </div>

            <div className="filter-section">
              <h4>Sort By</h4>
              <select
                value={filters.sortBy}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, sortBy: e.target.value }))
                }
                className="sort-select"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name</option>
              </select>
            </div>

            <div className="filter-section">
              <h4>Flavors</h4>
              <div className="filter-options">
                {flavors.map((flavor) => (
                  <label key={flavor} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={filters.flavor.includes(flavor)}
                      onChange={() => handleFlavorChange(flavor)}
                    />
                    <span>{flavor}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-section">
              <h4>Price Range</h4>
              <div className="price-inputs">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.priceRange.min}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      priceRange: { ...prev.priceRange, min: Number(e.target.value) },
                    }))
                  }
                />
                <span>-</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.priceRange.max}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      priceRange: { ...prev.priceRange, max: Number(e.target.value) },
                    }))
                  }
                />
              </div>
            </div>

            <div className="filter-section">
              <h4>Dietary Preferences</h4>
              <div className="filter-options">
                {dietaryOptions.map((option) => (
                  <label key={option} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={filters.dietary.includes(option)}
                      onChange={() => handleDietaryChange(option)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <button className="clear-filters-btn" onClick={clearFilters}>
              Clear All Filters
            </button>
          </aside>

          <div className="products-main">
            <div className="products-toolbar">
              <button className="filter-toggle" onClick={() => setShowFilters(true)}>
                <FiFilter /> Filter
              </button>

              <div className="results-count">{filteredProducts.length} Products Found</div>

              <div className="view-toggle">
                <button
                  className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                >
                  <FiGrid />
                </button>
                <button
                  className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => setViewMode('list')}
                >
                  <FiList />
                </button>
              </div>
            </div>

            {loading ? (
              <LoadingSpinner />
            ) : (
              <div className={`products-container ${viewMode}`}>
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product, index) => (
                    <ProductCard key={product._id} product={product} index={index} />
                  ))
                ) : (
                  <div className="no-products">
                    <h3>No products found</h3>
                    <p>Try adjusting your filters</p>
                    <button className="btn btn-primary" onClick={clearFilters}>
                      Clear Filters
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
