import React from 'react';
import { User, Award, Stethoscope, Clock } from 'lucide-react';
import './DoctorCard.css';

const DoctorCard = ({ name, qualification, experience, specialization, imagePlaceholder }) => {
  return (
    <div className="doctor-card glass-panel animate-fade-in">
      <div className="doctor-image-container">
        {/* Placeholder for Doctor Image */}
        <div className="doctor-image-placeholder bg-navy">
          <User size={64} className="text-primary" />
        </div>
      </div>
      <div className="doctor-info">
        <h3 className="doctor-name">{name}</h3>
        <p className="doctor-spec text-primary">{specialization}</p>
        
        <div className="doctor-details">
          <div className="detail-item">
            <Award size={16} className="text-muted" />
            <span>{qualification}</span>
          </div>
          {experience && (
            <div className="detail-item">
              <Clock size={16} className="text-muted" />
              <span>{experience}</span>
            </div>
          )}
          <div className="detail-item">
            <Stethoscope size={16} className="text-muted" />
            <span>Consultant</span>
          </div>
        </div>
        
        <button className="btn btn-outline w-full mt-4">Book Appointment</button>
      </div>
    </div>
  );
};

export default DoctorCard;
