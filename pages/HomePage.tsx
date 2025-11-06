
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';
import { profileImage } from '../assets/profile';
import { LightBulbIcon, ArrowTrendingUpIcon, ChatBubbleLeftRightIcon } from '../components/icons';


const roles = ["Digital Marketing Expert.", "Web Developer.", "Performance Campaign Strategist.", "Growth Hacker."];

const HomePage: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    if (index === roles.length) {
      setIndex(0);
    }

    if (subIndex === roles[index].length + 1 && !reverse) {
      setReverse(true);
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 75 : 150);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse]);

  useEffect(() => {
    const blinkTimeout = setTimeout(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearTimeout(blinkTimeout);
  }, [blink]);


  return (
    <>
      <div className="container mx-auto px-4 pt-8 md:pt-16">
        {/* Hero Section */}
        <section className="grid md:grid-cols-2 gap-8 items-center min-h-[70vh]">
          <div className="animate-slide-in-left">
            <span className="text-emerald-400 font-semibold">Abhilesh Kumar Jha</span>
            <h1 className="text-4xl md:text-6xl font-black text-white my-4">
              I'm a <br/>
              <span className="text-emerald-400">{`${roles[index].substring(0, subIndex)}`}</span>
              <span className={`transition-opacity duration-300 ${blink ? 'opacity-100' : 'opacity-0'}`}>|</span>
            </h1>
            <p className="text-lg text-zinc-400 mb-8">
              With over 8 years of hands-on experience in digital marketing, I specialize in scaling businesses through data-driven performance campaigns, lead optimization, and robust web development.
            </p>
            <div className="flex gap-4">
              <Link to="/contact" className="bg-emerald-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-emerald-700 transition-transform transform hover:scale-105">
                Hire Me
              </Link>
              <Link to="/experience" className="bg-zinc-700 text-white font-semibold py-3 px-6 rounded-lg hover:bg-zinc-600 transition-transform transform hover:scale-105">
                My Experience
              </Link>
            </div>
          </div>
          <div className="flex justify-center items-center animate-fade-in-up">
            <div className="w-80 h-80 md:w-96 md:h-96 rounded-full bg-zinc-800 overflow-hidden border-4 border-emerald-500 shadow-2xl shadow-emerald-500/20">
              <img src={profileImage} alt="Abhilesh Kumar Jha" className="w-full h-full object-cover"/>
            </div>
          </div>
        </section>

        {/* Profile Summary */}
        <section className="py-16 md:py-24 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Profile Summary</h2>
            <div className="w-24 h-1 bg-emerald-500 mx-auto mb-8"></div>
            <p className="text-zinc-400 text-lg">
              Digital Marketing Manager with over 7 years of experience in real estate marketing, performance campaigns, and digital strategy. Proven expertise in Google Ads, Meta Ads, and lead optimization, with a strong record in driving conversions and managing large-scale ad budgets. Experienced in team leadership, project management, and scaling ROI-driven campaigns across multiple projects.
            </p>
          </div>
        </section>
      </div>
      
      {/* Why Partner With Me Section */}
      <section className="bg-zinc-800 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in-up">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Partner With Me?</h2>
              <p className="text-lg text-emerald-400 max-w-2xl mx-auto">I combine technical expertise with a strategic business mindset to deliver exceptional results.</p>
              <div className="w-24 h-1 bg-emerald-500 mx-auto mt-4"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="text-center p-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="flex items-center justify-center w-20 h-20 rounded-full bg-zinc-700 mb-6 border-2 border-emerald-500 mx-auto">
                <LightBulbIcon className="w-10 h-10 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Data-Driven Strategy</h3>
              <p className="text-zinc-400">Every decision is backed by data. I dive deep into analytics to uncover insights that inform strategy, ensuring your marketing budget is invested, not just spent.</p>
            </div>
            <div className="text-center p-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center justify-center w-20 h-20 rounded-full bg-zinc-700 mb-6 border-2 border-emerald-500 mx-auto">
                <ArrowTrendingUpIcon className="w-10 h-10 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">ROI-Focused Execution</h3>
              <p className="text-zinc-400">My primary goal is to deliver a positive return on your investment. I meticulously track campaigns, optimizing for profitability, not just vanity metrics.</p>
            </div>
            <div className="text-center p-8 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <div className="flex items-center justify-center w-20 h-20 rounded-full bg-zinc-700 mb-6 border-2 border-emerald-500 mx-auto">
                <ChatBubbleLeftRightIcon className="w-10 h-10 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Transparent Partnership</h3>
              <p className="text-zinc-400">You're always in the loop. I provide clear reports and maintain open communication, treating your business as if it were my own.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <div className="container mx-auto px-4">
        <section className="py-16 md:py-24 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">My Expertise</h2>
              <div className="w-24 h-1 bg-emerald-500 mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SERVICES.map((service, i) => (
                  <div key={i} className="bg-zinc-800 p-8 rounded-lg border border-zinc-700 hover:border-emerald-500 hover:shadow-2xl hover:shadow-emerald-500/10 transform hover:-translate-y-2 transition-all duration-300">
                      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-zinc-700 mb-6 border-2 border-emerald-500">
                        <service.icon className="w-8 h-8 text-emerald-400" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                      <p className="text-zinc-400">{service.description}</p>
                  </div>
              ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default HomePage;
