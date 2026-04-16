import React, { useState } from 'react';
import { CalendarCheck, ShieldCheck } from 'lucide-react';
import './AppointmentPage.css';

const AppointmentPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    problem: '',
    department: 'General'
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Formatting the WhatsApp Message
    const message = `Hello Apex Hospital Team!%0A%0AI would like to request an appointment.%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Department:* ${formData.department}%0A*Concern/Problem:* ${formData.problem}%0A%0APlease let me know the available timings.`;
    
    setTimeout(() => {
      window.open(`https://wa.me/15551234567?text=${message}`, '_blank');
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <div className="page-wrapper appointment-container animate-fade-in">
      <div className="container">
        <div className="appointment-grid grid grid-cols-2">
          <div className="appointment-info">
            <h1>Book Your <span className="text-primary">Appointment</span></h1>
            <p className="text-muted mt-4">
              Getting the right care is critical. Submit your details and our front desk will respond via WhatsApp to confirm your slot based on doctor availability.
            </p>
            
            <div className="glass-panel mt-8 info-card text-center">
               <ShieldCheck size={48} className="text-primary mx-auto mb-4" />
               <h3 className="mb-2">Your Data is Secure</h3>
               <p className="text-muted text-sm">We process all appointment requests securely. We will never share your medical data with third parties.</p>
            </div>
          </div>
          
          <div className="appointment-form-wrapper glass-panel">
            <h2 className="mb-6 flex items-center gap-2">
              <CalendarCheck className="text-primary" /> Request Slot
            </h2>
            <form onSubmit={handleSubmit} className="appointment-form">
              <div className="form-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  name="name" 
                  className="form-control" 
                  placeholder="John Doe" 
                  value={formData.name} 
                  onChange={handleChange} 
                  required 
                />
              </div>
              
              <div className="form-group">
                <label>Phone Number (WhatsApp)</label>
                <input 
                  type="tel" 
                  name="phone" 
                  className="form-control" 
                  placeholder="+91 XXXXX XXXXX" 
                  value={formData.phone} 
                  onChange={handleChange} 
                  required 
                />
              </div>

              <div className="form-group">
                <label>Preferred Department</label>
                <select 
                  name="department" 
                  className="form-control" 
                  value={formData.department} 
                  onChange={handleChange}
                >
                  <option value="General">General Consultation</option>
                  <option value="Neurosurgery">Neurosurgery</option>
                  <option value="Cardiology">Cardiology</option>
                  <option value="Orthopaedics">Orthopaedics</option>
                  <option value="Urology">Urology</option>
                  <option value="ENT">ENT</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>Describe Your Problem (Optional)</label>
                <textarea 
                  name="problem" 
                  className="form-control" 
                  rows="4" 
                  placeholder="Tell us briefly about your symptoms or reason for visit..."
                  value={formData.problem}
                  onChange={handleChange}
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className={`btn btn-primary btn-block ${isSubmitting ? 'loading' : ''}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Connecting...' : 'Request via WhatsApp'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentPage;
