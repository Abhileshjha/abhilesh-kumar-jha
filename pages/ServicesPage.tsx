
import React from 'react';
import { SERVICES } from '../constants';

const ServicesPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-16 animate-fade-in-up">
        <h1 className="text-4xl md:text-5xl font-black text-white">Services I Offer</h1>
        <p className="text-lg text-emerald-400 mt-2">Tailored solutions to elevate your digital presence and drive growth.</p>
        <div className="w-24 h-1 bg-emerald-500 mx-auto mt-4"></div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service, index) => (
          <div
            key={index}
            className="bg-zinc-800 p-8 rounded-lg border border-zinc-700 hover:border-emerald-500 hover:shadow-2xl hover:shadow-emerald-500/10 transform hover:-translate-y-2 transition-all duration-300 animate-fade-in-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-center justify-center w-20 h-20 rounded-full bg-zinc-700 mb-6 border-2 border-emerald-500 mx-auto">
              <service.icon className="w-10 h-10 text-emerald-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 text-center">{service.title}</h3>
            <p className="text-zinc-400 text-center">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesPage;