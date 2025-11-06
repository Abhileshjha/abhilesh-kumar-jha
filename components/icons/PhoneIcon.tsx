
import React from 'react';

const PhoneIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.211-.992-.55-1.34L16.07 14.85c-.34-.348-.826-.55-1.34-.55h-1.088c-.516 0-.992.211-1.34.55l-2.438 2.438c-5.48-2.772-9.284-6.576-12.056-12.056L6.75 6.75c.34-.348.55-.826.55-1.34V4.312A2.25 2.25 0 0 0 4.312 2H3a2.25 2.25 0 0 0-2.25 2.25v1.5Z" />
  </svg>
);
export default PhoneIcon;
