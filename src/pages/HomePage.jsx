import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldPlus, Clock, HeartPulse, Activity, BrainCircuit } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="page-wrapper animate-fade-in">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content">
            <span className="badge bg-emerald-100 text-emerald-800">
              <ShieldPlus size={16} /> 4.9⭐ Top-Rated Hospital in Metro City
            </span>
            <h1 className="hero-title">
              World-Class Healthcare, <br />
              <span className="text-primary">Closer to Home.</span>
            </h1>
            <p className="hero-subtitle">
              Apex Superspeciality Hospital provides advanced multi-speciality treatments and 24x7 trauma care. Your health is our highest priority.
            </p>
            <div className="hero-actions">
              <Link to="/appointment" className="btn btn-primary">
                Book Appointment
              </Link>
              <a href="tel:+15551234567" className="btn btn-outline">
                <Clock size={18} /> 24x7 Emergency Help
              </a>
            </div>
            
            <div className="stats-row mt-12">
              <div className="stat-item">
                <h3 className="stat-value">1600+</h3>
                <p className="stat-label">Happy Patients</p>
              </div>
              <div className="stat-item">
                <h3 className="stat-value">24/7</h3>
                <p className="stat-label">Trauma Care</p>
              </div>
              <div className="stat-item">
                <h3 className="stat-value">10+</h3>
                <p className="stat-label">Specialities</p>
              </div>
            </div>
          </div>
          
          <div className="hero-image-wrapper">
            <div className="hero-abstract-blob"></div>
            {/* Using a beautifully styled div instead of an image placeholder to maintain aesthetics without an actual image asset */}
            <div className="hero-visual glass-panel">
              <div className="medical-cross-icon pulse">
                 <HeartPulse size={120} className="text-primary opacity-50" />
              </div>
              <div className="floating-card top-left shadow-lg">
                 <strong>Dr. John Smith</strong><br/><small>Neurology Expert</small>
              </div>
              <div className="floating-card bottom-right shadow-lg">
                 <strong>Advanced ICU</strong><br/><small>Hygiene Assured</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Snippet */}
      <section className="section bg-surface">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Our Departments & Specialities</h2>
            <p className="section-desc">Comprehensive medical care across various disciplines.</p>
          </div>
          
          <div className="grid grid-cols-4 mt-12">
            <ServiceCard 
              icon={BrainCircuit}
              title="Neurosurgery"
              description="Advanced brain and spine surgery by Dr. John Smith."
            />
            <ServiceCard 
              icon={Activity}
              title="Cardiology"
              description="Comprehensive heart care and diagnostics."
            />
            <ServiceCard 
              icon={ShieldPlus}
              title="Orthopaedics"
              description="Bone, joint problems, sports injuries & arthroscopy."
            />
            <ServiceCard 
              icon={HeartPulse}
              title="Urology"
              description="Minimally invasive urology surgery and kidney care."
            />
          </div>
          
          <div className="text-center mt-12">
            <Link to="/services" className="btn btn-secondary">View All Services</Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section bg-navy text-inverse features-section">
         <div className="container">
            <div className="grid grid-cols-2 features-grid">
               <div className="features-content text-white">
                  <h2>Why Choose Apex Hospital?</h2>
                  <p className="text-muted mt-4">We combine cutting-edge medical technology with compassionate care to deliver the best outcomes for our patients.</p>
                  
                  <ul className="feature-list mt-8">
                     <li>
                        <div className="feature-icon"><Activity size={20}/></div>
                        <div>
                           <h4>24x7 Emergency & Trauma Care</h4>
                           <p className="text-muted">Always ready for critical cases with zero delay.</p>
                        </div>
                     </li>
                     <li>
                        <div className="feature-icon"><HeartPulse size={20}/></div>
                        <div>
                           <h4>Clean & Hygienic Infrastructure</h4>
                           <p className="text-muted">Sterilized equipment and regular sanitation protocols.</p>
                        </div>
                     </li>
                  </ul>
               </div>
               <div className="features-image-wrapper">
                  <div className="glass-panel text-center experience-card">
                     <h3 className="text-primary" style={{fontSize: '3rem'}}>4.9</h3>
                     <div>⭐⭐⭐⭐⭐</div>
                     <p className="mt-4 text-white">Rated highly across 2000+ reviews on Google</p>
                  </div>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default HomePage;
