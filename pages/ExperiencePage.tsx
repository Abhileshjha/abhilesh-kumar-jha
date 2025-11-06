
import React from 'react';
import { EXPERIENCES, EDUCATION, KEY_RESPONSIBILITIES } from '../constants';
import { BriefcaseIcon, AcademicCapIcon, CheckCircleIcon } from '../components/icons';

const ExperiencePage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-16 animate-fade-in-up">
        <h1 className="text-4xl md:text-5xl font-black text-white">Career & Education</h1>
        <p className="text-lg text-emerald-400 mt-2">My professional journey and academic background.</p>
        <div className="w-24 h-1 bg-emerald-500 mx-auto mt-4"></div>
      </div>

      <div className="grid lg:grid-cols-5 gap-16">
        {/* Main Content: Experience & Education */}
        <div className="lg:col-span-3">
          {/* Work Experience */}
          <section className="mb-16 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center mb-8">
              <BriefcaseIcon className="w-8 h-8 text-emerald-400 mr-4"/>
              <h2 className="text-3xl font-bold text-white">Work Experience</h2>
            </div>
            <div className="relative border-l-2 border-zinc-700 ml-4">
              {EXPERIENCES.map((exp, index) => (
                <div key={index} className="mb-10 ml-8 relative">
                  <div className="absolute -left-[42px] mt-1.5 w-4 h-4 bg-emerald-500 rounded-full border-4 border-zinc-900"></div>
                  <time className="mb-1 text-sm font-normal leading-none text-emerald-400">{exp.period}</time>
                  <h3 className="text-xl font-semibold text-white mt-1">{exp.role}</h3>
                  <p className="text-md font-medium text-zinc-400 mb-3">{exp.company}</p>
                  <ul className="list-disc list-inside space-y-2 text-zinc-400">
                    {exp.description.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center mb-8">
               <AcademicCapIcon className="w-8 h-8 text-emerald-400 mr-4"/>
               <h2 className="text-3xl font-bold text-white">Academia</h2>
            </div>
             <div className="space-y-6">
                 {EDUCATION.map((edu, index) => (
                    <div key={index} className="bg-zinc-800 p-6 rounded-lg border border-zinc-700">
                        <div className="flex justify-between items-center">
                            <div>
                                <h3 className="text-lg font-semibold text-white">{edu.degree}</h3>
                                <p className="text-zinc-400">{edu.institution}</p>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-emerald-400">{edu.score}</p>
                                <p className="text-sm text-zinc-500">{edu.year}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
          </section>
        </div>

        {/* Sidebar: Key Responsibilities */}
        <div className="lg:col-span-2 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="sticky top-24 bg-zinc-800 p-8 rounded-lg border border-zinc-700">
            <h3 className="text-2xl font-bold text-white mb-6">Key Responsibilities</h3>
            <ul className="space-y-5">
              {KEY_RESPONSIBILITIES.map((resp, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircleIcon className="w-6 h-6 text-emerald-400 mr-3 mt-1 flex-shrink-0"/>
                  <div>
                    <h4 className="font-semibold text-white">{resp.title}</h4>
                    <p className="text-zinc-400 text-sm">{resp.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperiencePage;