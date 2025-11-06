
import React from 'react';
import { Link } from 'react-router-dom';
import { PORTFOLIO_NICHES } from '../constants';

const PortfolioPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-16 animate-fade-in-up">
        <h1 className="text-4xl md:text-5xl font-black text-white">My Portfolio</h1>
        <p className="text-lg text-emerald-400 mt-2">A showcase of successful campaigns across various industries.</p>
        <div className="w-24 h-1 bg-emerald-500 mx-auto mt-4"></div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PORTFOLIO_NICHES.map((niche, index) => (
          <Link
            to={`/portfolio/${niche.id}`}
            key={niche.id}
            className="block bg-zinc-800 p-8 rounded-lg border border-zinc-700 hover:border-emerald-500 hover:shadow-2xl hover:shadow-emerald-500/10 transform hover:-translate-y-2 transition-all duration-300 animate-fade-in-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-zinc-700 mb-6 border-2 border-emerald-500">
              <niche.icon className="w-8 h-8 text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{niche.title}</h3>
            <p className="text-zinc-400">{niche.description}</p>
             <span className="text-emerald-400 font-semibold mt-4 inline-block group">
                View Case Studies <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">&rarr;</span>
             </span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PortfolioPage;
