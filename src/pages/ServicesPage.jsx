import React from 'react';
import { BrainCircuit, Activity, ShieldPlus, HeartPulse, Stethoscope, Droplet, Eye, Ribbon } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';

const servicesData = [
  {
    icon: BrainCircuit,
    title: "Neurosurgery",
    description: "Advanced brain and spine surgery, stroke management, and treatment for neurological disorders including neck and spine problems."
  },
  {
    icon: Activity,
    title: "Cardiology",
    description: "Complete heart care, ECG, ECHO, and preventive cardiology."
  },
  {
    icon: ShieldPlus,
    title: "Orthopaedics",
    description: "Treatment for bones & joints, arthroscopy, sports injury surgery, and knee osteotomy."
  },
  {
    icon: HeartPulse,
    title: "Urology",
    description: "Kidney and urinary system care, minimally invasive urology surgeries."
  },
  {
    icon: Stethoscope,
    title: "General Surgery",
    description: "Routine and emergency surgical procedures with full ICU backup."
  },
  {
    icon: Activity,
    title: "Internal Medicine",
    description: "Comprehensive adult medical care and diagnostics."
  },
  {
    icon: Eye, /* Actually ENT */
    title: "ENT",
    description: "Ear, Nose, and Throat specialities handled by expert surgeons."
  },
  {
    icon: Droplet,
    title: "Hormonal & Diabetes Care",
    description: "Advanced diabetes management and hormonal treatments."
  }
];

const ServicesPage = () => {
  return (
    <div className="page-wrapper animate-fade-in">
      <div className="bg-surface section text-center">
        <div className="container">
          <h1 className="text-4xl text-navy font-bold mb-4">Services & Treatments</h1>
          <p className="text-muted max-w-2xl mx-auto">
            Apex Superspeciality Hospital offers comprehensive medical, surgical, and diagnostic services under one roof.
          </p>
        </div>
      </div>
      
      <div className="section container">
        <div className="grid grid-cols-3">
          {servicesData.map((svc, idx) => (
            <ServiceCard 
              key={idx}
              icon={svc.icon}
              title={svc.title}
              description={svc.description}
              link="/appointment"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ServicesPage;
