import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRocket, faShieldAlt, faCogs } from '@fortawesome/free-solid-svg-icons';

function Features() {
  const features = [
    { icon: faRocket, title: 'Fast Performance', description: 'Experience lightning-fast load times and smooth interactions.' },
    { icon: faShieldAlt, title: 'Secure', description: 'Your data is protected with top-notch security measures.' },
    { icon: faCogs, title: 'Customizable', description: 'Easily tailor the application to fit your needs.' },
  ];

  return (
    <section className="features-section">
      <div className="container">
        <h2 className="section-title">Features</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
                <FontAwesomeIcon icon={feature.icon} size="3x" className="feature-icon" />
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
        </div>
    </section>
    );
}

export default Features;