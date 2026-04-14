import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle, FiTruck, FiShield, FiAward } from 'react-icons/fi';
import ProductCard from '../../components/ProductCard/ProductCard';
import Newsletter from '../../components/Newsletter/Newsletter';
import { fetchProducts } from '../../redux/actions/productActions';
import './Home.css';

const Home = () => {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const featuredProducts = products?.slice(0, 4) || [];

  const benefits = [
    { icon: '🌿', title: 'Improves Digestion', description: 'High fiber content supports gut health and regular bowel movements' },
    { icon: '💪', title: 'High Fiber', description: '4.85g dietary fiber per 100g keeps you full and satisfied longer' },
    { icon: '📊', title: 'Low Glycemic Index', description: 'GI tested at 44 - perfect for blood sugar management' },
    { icon: '🌱', title: 'Gluten-Free & Vegan', description: '100% plant-based, suitable for all dietary preferences' }
  ];

  const trustIndicators = [
    { icon: <FiTruck />, title: 'Free Shipping', description: 'On orders above ₹499' },
    { icon: <FiShield />, title: 'FSSAI Certified', description: 'Quality & safety assured' },
    { icon: <FiAward />, title: 'NABL Lab Tested', description: 'Scientifically validated' },
    { icon: <FiCheckCircle />, title: '100% Natural', description: 'No preservatives or additives' }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content slide-in-left">
            <span className="hero-badge">Ancient Wisdom • Modern Wellness</span>
            <h1 className="hero-title">
              Coconut-Infused<br />
              <span className="text-gradient">Khakhra</span>
            </h1>
            <p className="hero-subtitle">The Divine Healthy Crunch</p>
            <p className="hero-description">
              Experience the perfect blend of tradition and nutrition. 
              Our coconut flour khakhras are crafted to nourish your body 
              and delight your taste buds.
            </p>
            <div className="hero-cta">
              <Link to="/shop" className="btn btn-primary">
                Explore Story <FiArrowRight />
              </Link>
              <Link to="/our-story" className="btn btn-outline">
                Learn More
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-value">44</span>
                <span className="stat-label">Glycemic Index</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">4.85g</span>
                <span className="stat-label">Fiber per 100g</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">22g</span>
                <span className="stat-label">Protein per 100g</span>
              </div>
            </div>
          </div>
          <div className="hero-image slide-in-right">
            <div className="hero-image-wrapper">
              <img src="/images/hero-khakhra.png" alt="WIN-DIA Khakhra" />
              <div className="hero-image-badge">
                <span>Low GI</span>
                <span>Tested</span>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-wave">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0,64L80,58.7C160,53,320,43,480,48C640,53,800,75,960,80C1120,85,1280,75,1360,69.3L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" />
          </svg>
        </div>
      </section>

      {/* From Ancient Wisdom Section */}
      <section className="ancient-wisdom-section">
        <div className="container">
          <div className="ancient-wisdom-grid">
            <div className="ancient-wisdom-content fade-in-up">
              <span className="section-label">Our Heritage</span>
              <h2>From Ancient Wisdom to Modern Wellness</h2>
              <p className="lead-text">
                In ancient cultures, coconut was considered a divine gift, revered for its 
                purity and symbolic connection to the gods. They used coconut as offerings 
                to ensure everyone consumed this amazing fruit.
              </p>
              <p>
                Today, we're reviving this sacred wisdom. WIN-DIA bridges the gap between 
                traditional knowledge and modern nutritional science, creating snacks that 
                truly nourish your body and soul.
              </p>
              <div className="wisdom-features">
                <div className="wisdom-feature">
                  <FiCheckCircle className="feature-icon" />
                  <span>100% Natural Ingredients</span>
                </div>
                <div className="wisdom-feature">
                  <FiCheckCircle className="feature-icon" />
                  <span>Traditional Roasting Techniques</span>
                </div>
                <div className="wisdom-feature">
                  <FiCheckCircle className="feature-icon" />
                  <span>No Artificial Preservatives</span>
                </div>
              </div>
              <Link to="/our-story" className="btn btn-primary">
                Discover Our Story <FiArrowRight />
              </Link>
            </div>
            <div className="ancient-wisdom-image fade-in-up">
              <div className="image-grid">
                <img src="/images/coconut-farm.jpg" alt="Coconut Farm" className="grid-image-1" />
                <img src="/images/factory.jpg" alt="WIN-DIA Factory" className="grid-image-2" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose WIN-DIA */}
      <section className="benefits-section bg-cream">
        <div className="container">
          <h2 className="section-title">Why Choose WIN-DIA</h2>
          <p className="section-subtitle">
            Experience the difference with our scientifically formulated coconut flour khakhras
          </p>
          <div className="benefits-grid">
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className="benefit-card fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="benefit-icon">{benefit.icon}</div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Solution Section */}
      <section className="problem-solution-section">
        <div className="container">
          <div className="problem-solution-grid">
            <div className="problem-card slide-in-left">
              <span className="card-badge badge-problem">Problem</span>
              <h3>The Modern Diet Crisis</h3>
              <p>
                Today's market is flooded with products claiming to be gluten-free, 
                high-protein, and low-carb - but how many actually improve your digestion?
              </p>
              <ul className="problem-list">
                <li>Processed foods with hidden ingredients</li>
                <li>Low fiber intake causing digestive issues</li>
                <li>Misleading health claims on packaging</li>
                <li>Rising lifestyle diseases and stress</li>
              </ul>
            </div>
            <div className="solution-card slide-in-right">
              <span className="card-badge badge-solution">Solution</span>
              <h3>WIN-DIA Coconut Flour Khakhra</h3>
              <p>
                Not just a health label - our khakhra truly works, thanks to naturally 
                high fiber content from coconut flour.
              </p>
              <ul className="solution-list">
                <li>Genuinely supports gut health and digestion</li>
                <li>Noticeable improvement in bowel movement</li>
                <li>Feel light, relieved, and energized all day</li>
                <li>Scientifically tested with proven results</li>
              </ul>
              <div className="solution-highlight">
                <span className="highlight-text">"WIN-DIA for dine keeps the gut in line"</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products-section">
        <div className="container">
          <h2 className="section-title">Our Signature Khakhras</h2>
          <p className="section-subtitle">
            Fiber-rich, gluten-free, and absolutely delicious
          </p>
          
          {loading ? (
            <div className="loading-spinner">Loading...</div>
          ) : (
            <div className="products-grid">
              {featuredProducts.map((product, index) => (
                <ProductCard 
                  key={product._id} 
                  product={product} 
                  index={index}
                />
              ))}
            </div>
          )}
          
          <div className="view-all-wrapper">
            <Link to="/shop" className="btn btn-outline-primary">
              View All Products <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* How It's Made */}
      <section className="how-made-section bg-cream">
        <div className="container">
          <h2 className="section-title">How It's Made</h2>
          <p className="section-subtitle">
            From coconut farm to your plate - a journey of quality and care
          </p>
          
          <div className="process-timeline">
            <div className="process-step fade-in-up">
              <div className="process-icon">🌴</div>
              <div className="process-content">
                <h4>Coconut Farm</h4>
                <p>Sourced from premium coconut farms in Karnataka</p>
              </div>
            </div>
            <div className="process-connector"></div>
            <div className="process-step fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="process-icon">⚙️</div>
              <div className="process-content">
                <h4>Milk Extraction</h4>
                <p>Cold-pressed to preserve nutrients and flavor</p>
              </div>
            </div>
            <div className="process-connector"></div>
            <div className="process-step fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="process-icon">🌾</div>
              <div className="process-content">
                <h4>Flour Production</h4>
                <p>By-product transformed into nutrient-rich coconut flour</p>
              </div>
            </div>
            <div className="process-connector"></div>
            <div className="process-step fade-in-up" style={{ animationDelay: '0.6s' }}>
              <div className="process-icon">🔥</div>
              <div className="process-content">
                <h4>Traditional Roasting</h4>
                <p>Carefully roasted for perfect crispness and flavor</p>
              </div>
            </div>
            <div className="process-connector"></div>
            <div className="process-step fade-in-up" style={{ animationDelay: '0.8s' }}>
              <div className="process-icon">📦</div>
              <div className="process-content">
                <h4>Quality Packaging</h4>
                <p>Vacuum sealed to maintain freshness and crispness</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Innovation Showcase */}
      <section className="innovation-section">
        <div className="container">
          <div className="innovation-grid">
            <div className="innovation-content fade-in-up">
              <span className="section-label">Innovation</span>
              <h2>First-of-its-kind in the World</h2>
              <p className="lead-text">
                We transform gluten-free from just a label into a real digestive health solution.
              </p>
              <div className="innovation-features">
                <div className="innovation-feature">
                  <h4>Ingredient Innovation</h4>
                  <p>Utilizing coconut flour - a by-product of coconut milk extraction, adding value to agri-waste and supporting circular economy.</p>
                </div>
                <div className="innovation-feature">
                  <h4>Health-Focused Formulation</h4>
                  <p>Supports gut health, vegan-friendly, gluten-free - aligning with modern nutritional trends.</p>
                </div>
                <div className="innovation-feature">
                  <h4>Shelf-Life Enhancement</h4>
                  <p>Vacuum packaging and careful dehydration protocols extend shelf life significantly.</p>
                </div>
              </div>
            </div>
            <div className="innovation-image fade-in-up">
              <div className="certification-badge">
                <span>NABL Lab Tested</span>
                <strong>GI = 44</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="trust-section">
        <div className="container">
          <div className="trust-grid">
            {trustIndicators.map((item, index) => (
              <div key={index} className="trust-card">
                <div className="trust-icon">{item.icon}</div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="founder-section bg-cream">
        <div className="container">
          <div className="founder-grid">
            <div className="founder-content fade-in-up">
              <span className="section-label">Our Founder</span>
              <h2>Smt G. Tejaswini</h2>
              <p className="founder-title">B.E., Woman Entrepreneur with 19+ years experience</p>
              <p className="founder-quote">
                "WIN-DIA was born from a simple idea - snacking should feel light, not heavy. 
                We've reimagined traditional khakhra for modern wellness."
              </p>
              <div className="founder-achievements">
                <div className="achievement">
                  <strong>19+ Years</strong>
                  <span>IOCL Dealership Experience</span>
                </div>
                <div className="achievement">
                  <strong>₹24 Cr</strong>
                  <span>Annual Turnover</span>
                </div>
                <div className="achievement">
                  <strong>Startup Karnataka</strong>
                  <span>KTech Elevate Winner</span>
                </div>
              </div>
              <div className="recognition-badges">
                <span className="badge">DST-iTBI Supported</span>
                <span className="badge">PMFME Recognized</span>
                <span className="badge">KAPPEC Partner</span>
              </div>
            </div>
            <div className="founder-image fade-in-up">
              <img src="/images/founder.jpg" alt="Smt G. Tejaswini" />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <Newsletter />
    </div>
  );
};

export default Home;
