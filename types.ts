// FIX: Import React to provide types for component props.
import React from 'react';

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year: number;
  score: string;
}

export interface Service {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
}

export interface KeyResponsibility {
    title: string;
    description: string;
}

export interface CaseStudy {
  client: string;
  challenge: string;
  solution: string;
  results: {
    title: string;
    value: string;
  }[];
  testimonial?: {
      quote: string;
      author: string;
  };
}

export interface PortfolioNiche {
    id: string;
    title: string;
    description: string;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}