
import { Experience, Education, Service, KeyResponsibility, PortfolioNiche, CaseStudy } from './types';
import { 
    MegaphoneIcon, CodeBracketIcon, ChartBarIcon, MagnifyingGlassIcon, RocketLaunchIcon, PresentationChartLineIcon,
    BuildingOfficeIcon, ShoppingCartIcon, HeartIcon, UserGroupIcon, SparklesIcon, BuildingStorefrontIcon, GlobeAltIcon
} from './components/icons';

export const EXPERIENCES: Experience[] = [
  {
    role: 'Marketing Head',
    company: 'PC Mantra Infosystem Pvt. Ltd.',
    period: 'February 2024 – Present',
    description: [
      'Led a team of 5 members, managing strategy, execution, and optimization of Google & Meta campaigns.',
      'Worked on multiple real estate projects across Noida, Greater Noida, and Gurgaon.',
      'Handled over ₹1 Crore in ad spend, generating 200+ confirmed bookings from Google Ads campaigns.',
      'Oversaw complete digital operations including landing page design, analytics, and performance tracking.',
      'Coordinated directly with management to align marketing strategy with business goals.',
    ],
  },
  {
    role: 'Senior Marketing Manager',
    company: 'Wealth Clinic Pvt. Ltd.',
    period: 'April 2023 – February 2024',
    description: [
      'Managed paid marketing campaigns for top builders and projects in Noida & Gurgaon.',
      'Optimized campaigns to maintain CPL under ₹700, increasing lead-to-booking ratio by 30%.',
      'Supervised campaign creatives, landing page CRO, and sales funnel tracking through CRM tools.',
      'Mentored junior marketing executives to improve targeting, bidding, and remarketing strategies.',
    ],
  },
  {
    role: 'Digital Marketing Manager',
    company: 'Rathi Global Realty Pvt. Ltd.',
    period: 'June 2022 – April 2023',
    description: [
      'Analyzed daily campaign performance to improve lead quality and reduce CPL.',
      'Managed end-to-end ad strategy and coordinated budgets with senior management.',
      'Maintained and updated landing pages according to project offers and seasonal campaigns.',
      'Conducted regular performance reviews and implemented data-driven improvements.',
    ],
  },
    {
    role: 'PPC Manager',
    company: 'Star Estate Pvt. Ltd.',
    period: 'August 2020 – June 2022',
    description: [
      'Created and managed Google & Facebook Ads for multiple residential and commercial projects.',
      'Designed and executed performance marketing campaigns with high ROI outcomes.',
      'Coordinated with sales teams to align campaigns with project launches and sales goals.',
    ],
  },
  {
    role: 'Google Ads Specialist',
    company: 'SMC Real Estate Advisors Pvt. Ltd.',
    period: 'June 2019 – January 2020',
    description: [
      'Generated real estate leads in the ticket size range of ₹15L-₹35L.',
      'Focused on performance improvement and campaign optimization.',
    ],
  },
  {
    role: 'Digital Marketing Executive',
    company: 'Hash Studioz Technologies Pvt. Ltd.',
    period: 'February 2018 – June 2019',
    description: [
      'Managed 4-5 AdWords accounts and performed SEO for multiple clients.',
      'Consistently improved CTR and reduced CPC through effective ad optimization.',
    ],
  },
];

export const EDUCATION: Education[] = [
  { degree: 'MBA (Marketing)', institution: 'MDU Rohtak', year: 2018, score: '87.5%' },
  { degree: 'B.Sc. (Mathematics)', institution: 'Sunrise University', year: 2014, score: '64.1%' },
  { degree: '12th', institution: 'Nepal Govt. Board', year: 2010, score: '62.6%' },
  { degree: '10th', institution: 'Nepal Govt. Board', year: 2008, score: '60%' },
];

export const SERVICES: Service[] = [
    {
        icon: MegaphoneIcon,
        title: 'Google & Meta Ads',
        description: 'Driving targeted traffic and generating high-quality leads through expertly managed PPC campaigns on Google and Meta platforms.'
    },
    {
        icon: MagnifyingGlassIcon,
        title: 'Search Engine Optimization (SEO)',
        description: 'Improving organic search visibility, driving relevant traffic, and boosting your website’s ranking on major search engines.'
    },
    {
        icon: CodeBracketIcon,
        title: 'Web Development',
        description: 'Building responsive, high-performance websites and landing pages optimized for user experience and conversions.'
    },
    {
        icon: ChartBarIcon,
        title: 'Performance Marketing',
        description: 'Executing data-driven campaigns focused on ROI, lead generation, and achieving key business objectives.'
    },
    {
        icon: RocketLaunchIcon,
        title: 'Conversion Rate Optimization (CRO)',
        description: 'Analyzing user behavior and optimizing landing pages and sales funnels to maximize conversion rates.'
    },
    {
        icon: PresentationChartLineIcon,
        title: 'Digital Strategy',
        description: 'Developing comprehensive digital marketing strategies that align with your business goals and deliver measurable results.'
    },
];

export const KEY_RESPONSIBILITIES: KeyResponsibility[] = [
    {
        title: 'PPC Campaign Management',
        description: 'End-to-end management of PPC campaigns (Search, Display, Video, Discovery).'
    },
    {
        title: 'Budget Optimization',
        description: 'Strategic budget allocation & optimization across Google and Meta platforms.'
    },
    {
        title: 'CRO & Funnel Tracking',
        description: 'Landing page analysis, funnel tracking, and conversion rate optimization.'
    },
    {
        title: 'Team Collaboration',
        description: 'Collaboration with sales and creative teams for ad performance and brand consistency.'
    },
    {
        title: 'Reporting & Analytics',
        description: 'Reporting and presentation of campaign performance to senior management.'
    },
];


export const PORTFOLIO_NICHES: PortfolioNiche[] = [
    { id: 'real-estate', title: 'Real Estate', description: 'Driving qualified leads and property bookings for top builders and developers.', icon: BuildingOfficeIcon },
    { id: 'ecommerce', title: 'E-commerce', description: 'Boosting online sales and customer acquisition for retail brands.', icon: ShoppingCartIcon },
    { id: 'healthcare', title: 'Healthcare', description: 'Connecting patients with healthcare providers through targeted digital campaigns.', icon: HeartIcon },
    { id: 'professional-services', title: 'Professional Services', description: 'Generating client inquiries for consultants, lawyers, and financial advisors.', icon: UserGroupIcon },
    { id: 'beauty-spa', title: 'Beauty & Spa', description: 'Increasing appointment bookings and brand visibility for wellness businesses.', icon: SparklesIcon },
    { id: 'small-business', title: 'Small Business', description: 'Helping local and individual businesses grow their online presence and customer base.', icon: BuildingStorefrontIcon },
    { id: 'tours-travels', title: 'Tours & Travels', description: 'Promoting travel packages and destinations to attract adventure seekers.', icon: GlobeAltIcon },
];

export const CASE_STUDIES: { [key: string]: { title: string; description: string; studies: CaseStudy[] } } = {
    'real-estate': {
        title: 'Real Estate Case Studies',
        description: 'Proven strategies for generating high-quality leads and accelerating property sales in a competitive market.',
        studies: [
            {
                client: 'Eldeco Ballads of Bliss',
                challenge: 'To generate a high volume of qualified leads and secure bookings for a new luxury residential project amidst fierce competition in the Noida region.',
                solution: 'Developed a multi-channel digital strategy focusing on hyper-targeted Google Search Ads, Meta Lead Gen campaigns, and high-converting landing pages. Utilized audience segmentation based on income, location, and online behavior to maximize ad spend efficiency.',
                results: [
                    { title: 'Google Ads Expense', value: '₹12 Lakhs' },
                    { title: 'Total Leads Generated', value: '>2,500' },
                    { title: 'Cost Per Lead (CPL)', value: '₹450' },
                    { title: 'Expressions of Interest (EOI)', value: '120' },
                    { title: 'Confirmed Bookings', value: '85' },
                ],
                testimonial: {
                    quote: "Abhilesh's data-driven approach transformed our lead generation process. The results speak for themselves – a record number of bookings in a single quarter!",
                    author: 'Marketing Director, Eldeco Group'
                }
            },
            // ... other real estate case studies
        ],
    },
    'ecommerce': {
        title: 'E-commerce Case Studies',
        description: 'Boosting online revenue, increasing cart value, and reducing customer acquisition costs for online retailers.',
        studies: [
            {
                client: 'CraftsVilla',
                challenge: 'Increase Return on Ad Spend (ROAS) and scale revenue for a handcrafted goods marketplace during the competitive holiday season.',
                solution: 'Implemented a full-funnel strategy using Google Shopping Ads, dynamic remarketing on Meta, and influencer collaborations. Optimized product feeds and created compelling video ads to showcase product quality.',
                results: [
                    { title: 'Ad Spend', value: '₹8 Lakhs' },
                    { title: 'Revenue Generated', value: '₹64 Lakhs' },
                    { title: 'Return on Ad Spend (ROAS)', value: '8x' },
                    { title: 'Conversion Rate Increase', value: '45%' },
                ],
                 testimonial: {
                    quote: "The strategic campaign execution during our peak season was flawless. We saw our best sales numbers to date, thanks to the targeted approach.",
                    author: 'CEO, CraftsVilla'
                }
            },
        ],
    },
    'healthcare': {
        title: 'Healthcare Case Studies',
        description: 'Connecting patients with providers and increasing appointment bookings for clinics and hospitals.',
        studies: [
            {
                client: 'Max Healthcare',
                challenge: 'Increase appointment bookings for specialized departments (Cardiology, Orthopedics) through digital channels.',
                solution: 'Ran hyper-local Google Search campaigns targeting specific medical condition keywords. Used Meta Ads to promote health awareness webinars, capturing leads for nurturing sequences.',
                results: [
                    { title: 'Monthly Ad Budget', value: '₹5 Lakhs' },
                    { title: 'New Patient Appointments', value: '600+/month' },
                    { title: 'Cost Per Appointment', value: '₹830' },
                    { title: 'Website Traffic Increase', value: '70%' },
                ],
                 testimonial: {
                    quote: "Their understanding of the healthcare sector's nuances and compliance was impressive. We successfully connected with hundreds of new patients.",
                    author: 'Chief Marketing Officer, Max Healthcare'
                }
            },
        ],
    },
    'professional-services': {
        title: 'Professional Services Case Studies',
        description: 'Generating high-value B2B and B2C leads for consultants, financial advisors, and legal firms.',
        studies: [
            {
                client: 'TaxBuddy India',
                challenge: 'Generate qualified leads for tax consultation services during the peak tax filing season.',
                solution: 'Utilized LinkedIn Ads to target professionals by job title and industry, combined with Google Search Ads for high-intent keywords. A free tax-planning ebook was used as a lead magnet.',
                results: [
                    { title: 'Campaign Duration', value: '3 Months' },
                    { title: 'Qualified Leads', value: '1,200+' },
                    { title: 'Lead-to-Client Conversion', value: '15%' },
                    { title: 'CPL Reduction', value: '25% vs. previous year' },
                ],
                 testimonial: {
                    quote: "The lead quality from this campaign was exceptional. We were able to convert a significant portion into long-term clients.",
                    author: 'Founder, TaxBuddy India'
                }
            },
        ],
    },
    'beauty-spa': {
        title: 'Beauty & Spa Case Studies',
        description: 'Filling appointment calendars and growing a loyal customer base for salons, spas, and wellness centers.',
        studies: [
            {
                client: 'Looks Salon',
                challenge: 'Increase bookings for high-margin services and attract a younger clientele to their new urban locations.',
                solution: 'Launched visually-driven campaigns on Instagram and Meta, featuring video testimonials and influencer partnerships. A "Book Now" call-to-action was integrated directly into ads and profiles, linked to their scheduling system.',
                results: [
                    { title: 'Online Bookings Increase', value: '200%' },
                    { title: 'Ad Spend ROAS', value: '6x' },
                    { title: 'Follower Growth', value: '15,000 in 3 months' },
                    { title: 'Avg. Customer Spend', value: '+20%' },
                ],
                 testimonial: {
                    quote: "Our online presence has never been stronger, and our appointment books are consistently full. The Instagram campaigns were a game-changer.",
                    author: 'Franchise Owner, Looks Salon'
                }
            },
        ],
    },
    'small-business': {
        title: 'Individual & Small Business Case Studies',
        description: 'Providing affordable and effective digital marketing solutions to help local businesses thrive online.',
        studies: [
            {
                client: 'The Yoga House',
                challenge: 'Increase class attendance and membership sign-ups for a local yoga studio with a limited budget.',
                solution: 'Focused on a hyper-local SEO strategy to rank for "yoga classes near me" and similar terms. Ran low-budget, geo-targeted Meta ads promoting a free trial class to a 5km radius.',
                results: [
                    { title: 'Local Search Ranking', value: '#1 for key terms' },
                    { title: 'New Memberships/Month', value: '25+' },
                    { title: 'Cost Per Lead', value: '< ₹200' },
                    { title: 'Trial Class Sign-ups', value: '80+/month' },
                ],
                 testimonial: {
                    quote: "As a small business, every rupee counts. The ROI we've seen from local SEO and targeted ads has been incredible for our growth.",
                    author: 'Owner, The Yoga House'
                }
            },
        ],
    },
    'tours-travels': {
        title: 'Tours & Travels Case Studies',
        description: 'Inspiring wanderlust and driving bookings for travel agencies and tour operators.',
        studies: [
            {
                client: 'MakeMyTrip',
                challenge: 'Promote new international travel packages and drive early-bird bookings for the summer season.',
                solution: 'Created captivating video ad campaigns for YouTube and Meta showcasing destination highlights. Used retargeting to show customized travel deals to users who had previously visited specific destination pages on the website.',
                results: [
                    { title: 'Booking Value', value: '₹2 Crores+' },
                    { title: 'Reach', value: '5 Million+ users' },
                    { title: 'Cost Per Booking', value: 'Reduced by 30%' },
                    { title: 'Click-Through Rate (CTR)', value: '3.5% on video ads' },
                ],
                testimonial: {
                    quote: "The visual storytelling in the campaigns was phenomenal and directly translated into bookings. A very successful and well-executed strategy.",
                    author: 'Senior Manager, MakeMyTrip'
                }
            },
        ],
    },
};
