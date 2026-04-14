import React from 'react';
import { FiAward, FiClock, FiFeather } from 'react-icons/fi';
import './OurStory.css';

const storyHighlights = [
  {
    icon: FiFeather,
    title: 'Tradition Reimagined',
    description: 'We blend centuries-old recipes with modern nutrition to deliver snacks that feel familiar and nourishing.',
  },
  {
    icon: FiAward,
    title: 'Premium Ingredients',
    description: 'Each batch is handcrafted using the highest-quality millets, spices, and seeds sourced from responsible growers.',
  },
  {
    icon: FiClock,
    title: 'Crafted for Today',
    description: 'Designed to fit busy lives, our products support your wellness goals without compromising taste.',
  },
];

const OurStory = () => (
  <div className="our-story-page">
    <div className="container">
      <section className="story-hero">
        <span className="section-label">About WIN-DIA</span>
        <h1>Born from a love of wholesome ingredients and mindful living.</h1>
        <p>
          WIN-DIA was founded to bring back the joy of nourishing snacks that are good for your body and your everyday routine.
          We celebrate bold flavour, gentle nutrition, and time-honored craftsmanship in every bite.
        </p>
      </section>

      <div className="story-grid">
        <div className="story-text">
          <h2>Why we make our snacks the way we do</h2>
          <p>
            Our journey began with a simple idea: healthy food should be memorable, not restrictive. We source nutrient-dense
            grains and spices, then transform them into snacks loaded with taste, texture and purpose.
          </p>
          <p>
            From our family kitchen to your table, every recipe is made to support your wellness journey with honest food and
            mindful ingredients.
          </p>
        </div>

        <aside className="story-highlights">
          {storyHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="story-card">
                <div className="story-icon">
                  <Icon />
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            );
          })}
        </aside>
      </div>
    </div>
  </div>
);

export default OurStory;

