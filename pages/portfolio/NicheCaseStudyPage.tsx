
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CASE_STUDIES } from '../../constants';
import { CheckCircleIcon } from '../../components/icons';

const NicheCaseStudyPage: React.FC = () => {
  const { nicheId } = useParams<{ nicheId: string }>();

  if (!nicheId || !CASE_STUDIES[nicheId]) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-bold text-white">Category Not Found</h1>
        <p className="text-zinc-400 mt-4">The portfolio category you're looking for does not exist.</p>
        <Link to="/portfolio" className="text-emerald-400 hover:text-emerald-500 mt-8 inline-block">
          &larr; Back to Portfolio
        </Link>
      </div>
    );
  }

  const { title, description, studies } = CASE_STUDIES[nicheId];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <Link to="/portfolio" className="text-emerald-400 hover:text-emerald-500 mb-4 inline-block">
            &larr; Back to Portfolio
          </Link>
          <h1 className="text-4xl md:text-5xl font-black text-white">{title}</h1>
          <p className="text-lg text-emerald-400 mt-2">{description}</p>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mt-4"></div>
        </div>

        <div className="space-y-16">
          {studies.map((study, index) => (
            <div 
              key={index} 
              className="bg-zinc-800 rounded-lg border border-zinc-700 p-8 animate-fade-in-up" 
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <h2 className="text-3xl font-bold text-white mb-2">{study.client}</h2>
              
              {study.testimonial && (
                 <blockquote className="my-6 border-l-4 border-emerald-500 pl-4 italic text-zinc-300">
                    <p>"{study.testimonial.quote}"</p>
                    <cite className="block text-right mt-2 not-italic text-sm text-zinc-400">&mdash; {study.testimonial.author}</cite>
                 </blockquote>
              )}

              <div className="grid md:grid-cols-2 gap-8 my-8">
                <div>
                  <h3 className="text-xl font-semibold text-emerald-400 mb-3">The Challenge</h3>
                  <p className="text-zinc-400">{study.challenge}</p>
                </div>
                 <div>
                  <h3 className="text-xl font-semibold text-emerald-400 mb-3">The Solution</h3>
                  <p className="text-zinc-400">{study.solution}</p>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-emerald-400 mb-4 text-center">Key Results</h3>
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 text-center">
                    {study.results.map(result => (
                        <div key={result.title} className="bg-zinc-900 p-4 rounded-lg">
                            <p className="text-2xl font-bold text-white">{result.value}</p>
                            <p className="text-sm text-zinc-400">{result.title}</p>
                        </div>
                    ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NicheCaseStudyPage;
