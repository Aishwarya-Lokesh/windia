import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiChevronRight, FiClock } from 'react-icons/fi';
import './Recipes.css';

const categories = [
  { emoji: '🍕', title: 'Khakhra Pizza', description: 'Turn khakhra into healthy pizza bases.', examples: 'Margherita Khakhra Pizza, Pesto Veggie Pizza' },
  { emoji: '🌮', title: 'Khakhra Chaat', description: 'Indian street food with a crunchy twist.', examples: 'Khakhra Bhel, Dahi Khakhra Chaat' },
  { emoji: '🥪', title: 'Khakhra Sandwich', description: 'Layered sandwich alternatives for every meal.', examples: 'Cucumber Mint Sandwich, Spicy Masala Stack' },
  { emoji: '🥣', title: 'Khakhra Crumbles', description: 'Soup and salad toppers with extra crunch.', examples: 'Tomato Soup Crunch, Caesar Salad Topper' },
  { emoji: '🍰', title: 'Khakhra Desserts', description: 'Sweet innovations for dessert lovers.', examples: 'Chocolate Khakhra Bark, Coconut Ladoo Crumble' },
  { emoji: '🎉', title: 'Party Platters', description: 'Entertaining ideas for every celebration.', examples: 'Khakhra Canapés, Dip Platter Pairings' },
];

const featuredRecipes = [
  {
    slug: 'methi-khakhra-pizza',
    title: 'Methi Khakhra Pizza with VCO Chutney',
    difficulty: 'Easy',
    prep: '10 mins',
    cook: '5 mins',
    flavor: 'Methi Khakhra',
    tags: ['Vegan', 'Gluten-Free', 'High-Protein'],
    rating: '4.8',
    reviews: 234,
    image: '/images/methi.jpg',
  },
  {
    slug: 'khakhra-chaat-delight',
    title: 'Khakhra Chaat Delight',
    difficulty: 'Medium',
    prep: '12 mins',
    cook: '0 mins',
    flavor: 'Garlic Khakhra',
    tags: ['Kid-Friendly', 'Low-Carb'],
    rating: '4.7',
    reviews: 189,
    image: '/images/garlic.jpg',
  },
  {
    slug: 'coconut-bark-dessert',
    title: 'Coconut Khakhra Bark',
    difficulty: 'Easy',
    prep: '8 mins',
    cook: '0 mins',
    flavor: 'Coconut Khakhra',
    tags: ['Vegan', 'Dessert'],
    rating: '4.9',
    reviews: 152,
    image: '/images/hero-khakhra.png',
  },
  {
    slug: 'spinach-khakhra-sandwich',
    title: 'Spinach Khakhra Sandwich',
    difficulty: 'Easy',
    prep: '10 mins',
    cook: '0 mins',
    flavor: 'Moringa Khakhra',
    tags: ['Healthy', 'Travel-Friendly'],
    rating: '4.6',
    reviews: 119,
    image: '/images/moringa.jpg',
  },
];

const communityRecipes = [
  { name: 'Priya S.', recipe: 'Curry Leaves Khakhra Canapés', label: 'Featured Home Cook' },
  { name: 'Aman K.', recipe: 'Garlic Khakhra Tiffin Stack', label: 'Customer Favorite' },
  { name: 'Neha R.', recipe: 'Khakhra Chivda Party Mix', label: 'Viral Snack Idea' },
];

const seasonalRecipes = [
  { season: 'Diwali Special', recipe: 'Khakhra Ladoo & Party Platter Ideas' },
  { season: 'Summer Coolers', recipe: 'Khakhra + Mint Yogurt Dip' },
  { season: 'Winter Warmers', recipe: 'Khakhra with Hot Soup & Chai' },
  { season: 'Monsoon', recipe: 'Crunchy Khakhra + Masala Chai' },
];

const dipRecipes = [
  { name: 'Mint-Coriander Chutney', pairing: 'All khakhra flavors' },
  { name: 'Roasted Red Pepper Hummus', pairing: 'Garlic or Plain Khakhra' },
  { name: 'Coconut Yogurt Dip', pairing: 'Curry Leaves Khakhra' },
  { name: 'Peanut-Coconut Chutney', pairing: 'All flavors' },
];

const mealPrepIdeas = [
  { title: 'Office Lunch Box', details: '2 Khakhras + dip + fruit = balanced meal' },
  { title: 'Kids Tiffin Box', details: 'Mini khakhra sandwiches + cheese cubes + grapes' },
  { title: 'Travel Snack Pack', details: '4 khakhras in airtight container for 24h freshness' },
  { title: 'Post-Workout Box', details: 'Khakhra + protein spread + banana' },
];

const filters = ['All', 'Breakfast', 'Lunch', 'Snacks', 'Dinner', 'Party', 'Kids-Friendly'];

const Recipes = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredRecipes = useMemo(() => {
    return featuredRecipes.filter((recipe) => {
      const matchesQuery = recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        recipe.flavor.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = activeFilter === 'All' || recipe.tags.some((tag) => tag.toLowerCase().includes(activeFilter.toLowerCase()));
      return matchesQuery && matchesFilter;
    });
  }, [searchQuery, activeFilter]);

  return (
    <div className="recipes-page">
      <section className="recipes-hero section">
        <div className="container recipes-hero-grid">
          <div className="hero-copy">
            <span className="hero-label">Recipe Inspiration</span>
            <h1>Beyond Snacking - Discover WIN-DIA Khakhra Recipes</h1>
            <p>Transform your favorite khakhra into delicious meals, appetizers, and desserts with easy recipe ideas for every occasion.</p>

            <form className="recipe-search" onSubmit={(e) => e.preventDefault()}>
              <FiSearch className="search-icon" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search recipes by ingredient, meal type, or flavor"
              />
            </form>

            <div className="recipe-filters">
              {filters.map((filter) => (
                <button
                  type="button"
                  key={filter}
                  className={`filter-chip ${activeFilter === filter ? 'active' : ''}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="recipe-week-card">
            <div className="recipe-week-label">Recipe of the Week</div>
            <img src="/images/hero-khakhra.png" alt="Recipe of the Week" />
            <div className="recipe-week-body">
              <h2>Methi Khakhra Pizza with VCO Chutney</h2>
              <p>Healthy, flavorful, and perfect for a quick lunch or snack.</p>
              <Link to="/recipes/methi-khakhra-pizza" className="btn btn-primary">
                View Recipe <FiChevronRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="category-section section">
        <div className="container">
          <div className="section-header">
            <h2>Recipe Categories</h2>
            <p>Six tasty categories to help customers find the perfect khakhra recipe.</p>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <article key={category.title} className="category-card">
                <div className="category-emoji">{category.emoji}</div>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <strong>{category.examples}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="featured-recipes-section section bg-cream">
        <div className="container">
          <div className="section-header">
            <h2>Featured Recipes</h2>
            <p>Hand-picked recipes that make WIN-DIA khakhra the star of every plate.</p>
          </div>
          <div className="recipe-list-grid">
            {filteredRecipes.map((recipe) => (
              <Link key={recipe.slug} to={`/recipes/${recipe.slug}`} className="recipe-card">
                <img src={recipe.image} alt={recipe.title} />
                <div className="recipe-card-body">
                  <div className="recipe-card-top">
                    <span className={`difficulty-pill difficulty-${recipe.difficulty.toLowerCase()}`}>{recipe.difficulty}</span>
                    <span className="recipe-rating">{recipe.rating} ⭐ ({recipe.reviews})</span>
                  </div>
                  <h3>{recipe.title}</h3>
                  <div className="recipe-meta">
                    <span><FiClock /> {recipe.prep} + {recipe.cook}</span>
                    <span>{recipe.flavor}</span>
                  </div>
                  <div className="recipe-tags">
                    {recipe.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="community-section section">
        <div className="container">
          <div className="section-header">
            <h2>Community Recipes</h2>
            <p>Real customer creations, recipe uploads, and home cook highlights.</p>
          </div>
          <div className="community-grid">
            {communityRecipes.map((entry) => (
              <div key={entry.recipe} className="community-card">
                <div className="community-avatar">{entry.name.charAt(0)}</div>
                <div>
                  <strong>{entry.recipe}</strong>
                  <p>{entry.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="seasonal-section section bg-cream">
        <div className="container">
          <div className="section-header">
            <h2>Seasonal & Occasion Recipes</h2>
            <p>Fresh recipe ideas that change with every festival and season.</p>
          </div>
          <div className="seasonal-grid">
            {seasonalRecipes.map((item) => (
              <div key={item.season} className="seasonal-card">
                <strong>{item.season}</strong>
                <p>{item.recipe}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dip-section section">
        <div className="container">
          <div className="section-header">
            <h2>Dip & Spread Recipes</h2>
            <p>Perfect pairings that elevate every khakhra bite.</p>
          </div>
          <div className="dip-grid">
            {dipRecipes.map((dip) => (
              <div key={dip.name} className="dip-card">
                <h3>{dip.name}</h3>
                <p>{dip.pairing}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="meal-prep-section section bg-cream">
        <div className="container">
          <div className="section-header">
            <h2>Meal Prep & Bento Box Ideas</h2>
            <p>Simple, healthy meal planning ideas for busy customers.</p>
          </div>
          <div className="meal-prep-grid">
            {mealPrepIdeas.map((item) => (
              <div key={item.title} className="meal-prep-card">
                <h3>{item.title}</h3>
                <p>{item.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Recipes;
