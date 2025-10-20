import React from 'react';
import AnimatedSection from './AnimatedSection';
import { SERVICES_DATA } from '../constants';
import { Service } from '../types';

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
  <div className="bg-slate-900/50 p-8 rounded-xl border border-slate-800 hover:border-green-500/50 transition-all duration-300 h-full flex flex-col">
    <div className="text-green-400 mb-4">{service.icon}</div>
    <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
    <p className="text-gray-400 flex-grow">{service.description}</p>
  </div>
);

const Services: React.FC = () => {
  return (
    <AnimatedSection className="py-20 md:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white">Our Core Pillars</h2>
          <p className="text-lg text-gray-400 mt-4 max-w-3xl mx-auto">
            We solve complex business problems by integrating advanced technology across three key areas.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Services;