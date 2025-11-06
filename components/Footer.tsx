
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-900 border-t border-zinc-800 mt-20">
      <div className="max-w-screen-xl mx-auto p-4 md:py-8">
        <div className="sm:flex sm:items-center sm:justify-between">
          <a href="#" className="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse">
            <span className="self-center text-2xl font-bold whitespace-nowrap text-white">AK Jha</span>
          </a>
          <span className="block text-sm text-zinc-400 sm:text-center">© {new Date().getFullYear()} Abhilesh Kumar Jha. All Rights Reserved.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;