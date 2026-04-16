import React from 'react';
import './ServiceCard.css';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServiceCard = ({ icon: Icon, title, description, link = "/services" }) => {
  return (
    <div className="service-card glass-panel animate-fade-in">
      <div className="service-icon-wrapper text-primary">
        <Icon size={32} />
      </div>
      <h3 className="service-title">{title}</h3>
      <p className="service-desc">{description}</p>
      <Link to={link} className="service-link text-primary">
        Learn more <ArrowRight size={16} />
      </Link>
    </div>
  );
};

export default ServiceCard;
