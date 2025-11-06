
import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircleIcon } from '../components/icons';

const PricingCard: React.FC<{ title: string; price: string; description: string; features: string[]; isFeatured?: boolean }> = ({ title, price, description, features, isFeatured = false }) => (
  <div className={`rounded-lg p-8 border ${isFeatured ? 'bg-zinc-800 border-emerald-500 shadow-2xl shadow-emerald-500/10' : 'bg-zinc-800/50 border-zinc-700'} flex flex-col`}>
    {isFeatured && <span className="text-sm font-semibold text-emerald-400 bg-emerald-900/50 px-3 py-1 rounded-full self-start mb-4">Most Popular</span>}
    <h3 className="text-2xl font-bold text-white">{title}</h3>
    <p className="text-zinc-400 mt-2 mb-6">{description}</p>
    <div className="my-4">
      <span className="text-4xl font-extrabold text-white">{price}</span>
      { title.includes('Ads') && <span className="text-zinc-400">/month</span> }
    </div>
    <ul className="space-y-4 mb-8 flex-grow">
      {features.map((feature, i) => (
        <li key={i} className="flex items-start">
          <CheckCircleIcon className="w-5 h-5 text-emerald-400 mr-3 mt-1 flex-shrink-0" />
          <span className="text-zinc-300">{feature}</span>
        </li>
      ))}
    </ul>
    <Link to="/contact" className={`w-full text-center font-semibold py-3 px-6 rounded-lg transition-colors duration-300 ${isFeatured ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-zinc-700 text-white hover:bg-zinc-600'}`}>
      Get Started
    </Link>
  </div>
);

const PricingPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-16 animate-fade-in-up">
        <h1 className="text-4xl md:text-5xl font-black text-white">Flexible Pricing Plans</h1>
        <p className="text-lg text-emerald-400 mt-2">Transparent pricing designed to fit your needs and scale your business.</p>
        <div className="w-24 h-1 bg-emerald-500 mx-auto mt-4"></div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <PricingCard
            title="Web Development"
            price="Custom"
            description="High-performance websites and landing pages tailored to your brand."
            features={[
              "Responsive Design",
              "Performance Optimization",
              "SEO-friendly Structure",
              "Content Management System",
              "Ongoing Support"
            ]}
          />
        </div>

        <div className="transform lg:scale-105 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <PricingCard
            title="Google & Meta Ads"
            price="₹35,000"
            description="Minimum monthly retainer or 10% of ad spend, whichever is greater."
            features={[
              "Dedicated Campaign Manager",
              "Keyword Research & Targeting",
              "Ad Copy & Creative Design",
              "Weekly Performance Reports",
              "Conversion Tracking Setup",
              "Monthly Strategy Calls"
            ]}
            isFeatured={true}
          />
        </div>
        
        <div className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <PricingCard
            title="SEO & Digital Strategy"
            price="Custom"
            description="Comprehensive strategies to boost your organic growth and online visibility."
            features={[
              "Technical SEO Audit",
              "On-Page & Off-Page SEO",
              "Content Strategy",
              "Competitor Analysis",
              "Detailed Analytics Reporting"
            ]}
          />
        </div>
      </div>
    </div>
  );
};

export default PricingPage;