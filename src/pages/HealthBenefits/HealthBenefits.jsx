import React from 'react';
import { FiActivity, FiFeather, FiHeart, FiShield, FiZap, FiSmile } from 'react-icons/fi';
import './HealthBenefits.css';

const benefits = [
  {
    icon: FiActivity,
    title: 'Steady Energy',
    description: 'Enjoy stable blood sugar levels with low-GI grain blends designed to keep you energized longer.',
  },
  {
    icon: FiFeather,
    title: 'All Natural',
    description: 'Made from whole ingredients and naturally spiced for a clean wellness experience.',
  },
  {
    icon: FiHeart,
    title: 'Heart Healthy',
    description: 'Rich in fiber and nutrition, our recipes support healthy digestion and cardiovascular wellbeing.',
  },
  {
    icon: FiShield,
    title: 'Immunity Support',
    description: 'Balanced nutrition with antioxidant-rich seeds and grains to support everyday resilience.',
  },
  {
    icon: FiZap,
    title: 'Nutrient Dense',
    description: 'Smart snacking made with premium ingredients for nourishment without compromise.',
  },
  {
    icon: FiSmile,
    title: 'Daily Wellness',
    description: 'A delicious, gut-friendly alternative designed for healthy lifestyles and mindful living.',
  },
];

const HealthBenefits = () => (
  <div className="health-benefits-page">
    <div className="container">
      <section className="benefits-hero">
        <span className="section-label">Health Benefits</span>
        <h1>Functional snacking that supports your body from the inside out.</h1>
        <p>
          WIN-DIA blends ancient ingredients with modern nutrition to create tasty snacks that help you maintain steady energy,
          support digestion, and feel lighter all day.
        </p>
      </section>

      <div className="benefits-grid">
        {benefits.map((benefit) => {
          const Icon = benefit.icon;
          return (
            <article key={benefit.title} className="benefit-card">
              <div className="benefit-icon">
                <Icon />
              </div>
              <div>
                <h2>{benefit.title}</h2>
                <p>{benefit.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </div>
);

export default HealthBenefits;

