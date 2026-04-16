import React from 'react';
import DoctorCard from '../components/DoctorCard';

const doctorsData = [
  {
    name: "Dr. John Smith",
    specialization: "Neurosurgery (Brain & Spine)",
    qualification: "M.D., F.A.C.S.",
    experience: "15+ Years"
  },
  {
    name: "Dr. Sarah Jenkins",
    specialization: "Orthopaedic Surgeon",
    qualification: "M.D. (Orthopaedics)",
    experience: "10+ Years"
  },
  {
    name: "Dr. Emily Chen",
    specialization: "ENT Specialist",
    qualification: "M.D., Board Certified",
    experience: "12+ Years"
  },
  {
    name: "Emergency Duty Doctor",
    specialization: "Critical Care / Trauma",
    qualification: "M.D. (Medicine)",
    experience: "24x7 Available"
  }
];

const DoctorsPage = () => {
  return (
    <div className="page-wrapper animate-fade-in">
      <div className="bg-surface section text-center border-b border-gray-200">
        <div className="container">
          <h1 className="text-4xl text-navy font-bold mb-4">Our Specialists</h1>
          <p className="text-muted max-w-2xl mx-auto">
            Meet our highly qualified and experienced team of doctors dedicated to providing the best healthcare globally.
          </p>
        </div>
      </div>
      
      <div className="section container">
        <div className="grid grid-cols-4">
          {doctorsData.map((doc, idx) => (
            <DoctorCard 
              key={idx}
              name={doc.name}
              specialization={doc.specialization}
              qualification={doc.qualification}
              experience={doc.experience}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default DoctorsPage;
