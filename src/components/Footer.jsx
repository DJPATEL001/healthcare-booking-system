import React from 'react';
import { Link } from 'react-router-dom';
import { HeartPulse, MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer section bg-navy text-inverse">
      <div className="container grid grid-cols-4">
        {/* Brand */}
        <div className="footer-col animate-fade-in delay-100">
          <Link to="/" className="brand">
            <HeartPulse size={32} className="text-primary" />
            <div className="brand-text">
              <span className="brand-name text-white">Apex</span>
              <span className="brand-sub">Superspeciality Hospital</span>
            </div>
          </Link>
          <p className="mt-4 text-muted">
            Delivering advanced healthcare with a patient-first approach. Your trusted 24x7 emergency & multi-speciality center in the city.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-col animate-fade-in delay-200">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/doctors">Our Doctors</Link></li>
            <li><Link to="/services">Services & Treatments</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/appointment">Book Appointment</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-col animate-fade-in delay-300">
          <h3 className="footer-heading">Specialities</h3>
          <ul className="footer-links">
            <li><Link to="/services">Neurosurgery</Link></li>
            <li><Link to="/services">Cardiology</Link></li>
            <li><Link to="/services">Orthopaedics</Link></li>
            <li><Link to="/services">Urology</Link></li>
            <li><Link to="/services">General Surgery</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-col animate-fade-in delay-400">
          <h3 className="footer-heading">Contact</h3>
          <ul className="contact-info">
            <li>
              <MapPin size={20} className="text-primary" />
              <span>123 Medical Boulevard, Healthcare District, Metro City 10001</span>
            </li>
            <li>
              <Phone size={20} className="text-primary" />
              <span>+1 (555) 123-4567</span>
            </li>
            <li>
              <Mail size={20} className="text-primary" />
              <span>info@apexmedicaldemo.com</span>
            </li>
            <li>
              <Clock size={20} className="text-primary" />
              <span>24x7 Emergency Care Available</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container text-center">
          <p>&copy; {new Date().getFullYear()} Apex Superspeciality Hospital. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
