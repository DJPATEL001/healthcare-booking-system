import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const ContactPage = () => {
  return (
    <div className="page-wrapper animate-fade-in">
      <div className="bg-surface section text-center border-b border-gray-200">
        <div className="container">
          <h1 className="text-4xl text-navy font-bold mb-4">Contact Us</h1>
          <p className="text-muted max-w-2xl mx-auto">
            We are here to help you 24x7. Reach out to us for emergencies, appointments, or general inquiries.
          </p>
        </div>
      </div>
      
      <div className="section container">
        <div className="grid grid-cols-2 gap-12 items-start">
          <div className="contact-details glass-panel p-8">
            <h2 className="text-2xl mb-6">Get In Touch</h2>
            
            <div className="flex gap-4 mb-6">
              <div className="bg-emerald-100 text-emerald-800 p-3 rounded-full h-12 w-12 flex items-center justify-center shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold text-navy">Hospital Address</h4>
                <p className="text-muted mt-1">123 Medical Boulevard, Healthcare District, Metro City 10001</p>
              </div>
            </div>

            <div className="flex gap-4 mb-6">
              <div className="bg-emerald-100 text-emerald-800 p-3 rounded-full h-12 w-12 flex items-center justify-center shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-bold text-navy">Emergency & Appointment</h4>
                <p className="text-muted mt-1">+1 (555) 123-4567</p>
              </div>
            </div>

            <div className="flex gap-4 mb-6">
              <div className="bg-emerald-100 text-emerald-800 p-3 rounded-full h-12 w-12 flex items-center justify-center shrink-0">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="font-bold text-navy">Email Address</h4>
                <p className="text-muted mt-1">info@apexmedicaldemo.com</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-emerald-100 text-emerald-800 p-3 rounded-full h-12 w-12 flex items-center justify-center shrink-0">
                <Clock size={24} />
              </div>
              <div>
                <h4 className="font-bold text-navy">Working Hours</h4>
                <p className="text-muted mt-1">24x7 Emergency Services Available</p>
              </div>
            </div>
          </div>
          
          <div className="map-container glass-panel overflow-hidden h-full min-h-[400px]">
            {/* Embed Google Map representing generic US city logic */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.25280006935!2d-74.144487440474!3d40.697631233306016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, minHeight: '400px' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
