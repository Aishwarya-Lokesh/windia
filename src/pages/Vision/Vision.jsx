import React from 'react';
import './Vision.css';

const Vision = () => {
  return (
    <div className="vision-page section">
      <div className="container">
        <div className="vision-intro">
          <span className="vision-label">Our Vision</span>
          <h1>WIN-DIA as a Lifestyle Brand</h1>
          <p>We are building a brand that supports mindful eating, meaningful nutrition, and joyful daily rituals for modern families.</p>
        </div>

        <div className="vision-grid">
          <article>
            <h2>Healthy by Design</h2>
            <p>Every product is formulated to balance tradition with modern wellness so customers can eat better without sacrificing taste.</p>
          </article>
          <article>
            <h2>Community First</h2>
            <p>We want our customers to share recipes, voices, and stories that inspire others to cook creatively with WIN-DIA.</p>
          </article>
          <article>
            <h2>Sustainable Growth</h2>
            <p>From local farm sourcing to eco-friendly packaging, our vision is rooted in doing more good for people and the planet.</p>
          </article>
        </div>
      </div>
    </div>
  );
};

export default Vision;
