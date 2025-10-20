import React from 'react';
import { Service, TeamMember, CaseStudy, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About Us' },
  { href: '#work', label: 'Our Work' },
  { href: '#contact', label: 'Contact' },
];

export const SERVICES_DATA: Service[] = [
  {
    icon: <GlobeAltIcon />,
    title: 'Intelligent Procurement & Supply Chain',
    description: 'Optimize your supply chain with intelligent technology, connecting you to top suppliers through e-procurement platforms and AI-driven data analysis for full transparency.'
  },
  {
    icon: <MegaphoneIcon />,
    title: 'AI-Driven Product Marketing',
    description: 'Amplify your reach with an AI-powered marketing engine. We leverage AI for personalization, predictive analytics, and integrate core platforms like CMS & CRM.'
  },
  {
    icon: <ShieldCheckIcon />,
    title: 'Advanced Cybersecurity',
    description: 'Secure your enterprise with a proactive defense. We implement modern security frameworks including AI for threat detection, Zero Trust Architecture, and XDR.'
  }
];

export const TEAM_MEMBERS_DATA: TeamMember[] = [
  {
    imageUrl: 'https://picsum.photos/seed/jane/400/400',
    name: 'Dr. Evelyn Reed',
    role: 'Founder & CEO',
    bio: 'With a Ph.D. in AI and two decades in tech, Evelyn leads CyberNova with a vision for a secure digital future.'
  },
  {
    imageUrl: 'https://picsum.photos/seed/mark/400/400',
    name: 'Mark Chen',
    role: 'Head of Cybersecurity',
    bio: 'A former ethical hacker, Mark designs impenetrable security architectures for our clients.'
  },
  {
    imageUrl: 'https://picsum.photos/seed/samira/400/400',
    name: 'Samira Khan',
    role: 'Lead Cloud Architect',
    bio: 'Samira specializes in creating scalable, resilient, and cost-effective cloud infrastructures.'
  },
  {
    imageUrl: 'https://picsum.photos/seed/leo/400/400',
    name: 'Leo Maxwell',
    role: 'Director of Engineering',
    bio: 'Leo orchestrates our development teams to build innovative and high-quality custom software solutions.'
  }
];

export const CASE_STUDIES_DATA: CaseStudy[] = [
  {
    client: 'Fintech Innovators Inc.',
    problem: 'Needed a highly secure, compliant, and scalable cloud platform for their new mobile banking application.',
    solution: 'We designed and deployed a multi-cloud infrastructure with advanced threat detection and automated compliance checks.',
    result: 'Achieved 99.99% uptime, passed all security audits with flying colors, and scaled to 1 million users in 6 months.'
  },
  {
    client: 'HealthCare Logistics',
    problem: 'Struggled with an outdated supply chain management system, causing delays and data inaccuracies.',
    solution: 'Developed a custom, real-time logistics platform with predictive analytics for inventory management.',
    result: 'Reduced delivery times by 30%, improved inventory accuracy to 99.8%, and cut operational costs by 15%.'
  },
  {
    client: 'E-commerce Giant',
    problem: 'Faced frequent DDoS attacks during peak sales seasons, leading to significant revenue loss.',
    solution: 'Implemented a comprehensive cybersecurity shield including a global CDN, WAF, and a 24/7 threat intelligence team.',
    result: 'Zero downtime during the last four major sales events, and a 400% increase in attack mitigation.'
  }
];

// SVG Icons
export function CyberNovaLogo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center space-x-3 ${className}`}>
        <svg width="40" height="40" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <radialGradient id="yellow-gradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                    <stop offset="0%" style={{ stopColor: '#ffeca8' }} />
                    <stop offset="100%" style={{ stopColor: '#f7d000' }} />
                </radialGradient>
                <linearGradient id="green-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#84cc16' }} />
                    <stop offset="100%" style={{ stopColor: '#4d7c0f' }} />
                </linearGradient>
            </defs>
            <g transform="translate(50, 50) scale(1.1)">
                <path d="M0 -45 L13.89 -22.5 L42.8 -26.57 L21.9 -6.95 L34.58 22.5 L9.51 16.22 L0 45 L-13.89 22.5 L-42.8 26.57 L-21.9 6.95 L-34.58 -22.5 L-9.51 -16.22 Z" fill="url(#green-gradient)" />
                <path d="M0,-35 A35,35 0 0,1 0,35 A20,20 0 0,0 0,-35 M0,-35 A35,35 0 0,0 0,35 A20,20 0 0,1 0,-35" fill="url(#green-gradient)" opacity="0.7" transform="rotate(30)"/>
                 <path d="M0,-35 A35,35 0 0,1 0,35 A20,20 0 0,0 0,-35 M0,-35 A35,35 0 0,0 0,35 A20,20 0 0,1 0,-35" fill="url(#green-gradient)" opacity="0.7" transform="rotate(90)"/>
                 <path d="M0,-35 A35,35 0 0,1 0,35 A20,20 0 0,0 0,-35 M0,-35 A35,35 0 0,0 0,35 A20,20 0 0,1 0,-35" fill="url(#green-gradient)" opacity="0.7" transform="rotate(150)"/>
                <circle cx="0" cy="0" r="18" fill="url(#yellow-gradient)" />
                 <circle cx="38" cy="-3" r="2.5" fill="#4d7c0f" />
                 <circle cx="25" cy="30" r="2.5" fill="#4d7c0f" />
                 <circle cx="-10" cy="-38" r="2.5" fill="#4d7c0f" />
                 <circle cx="-38" cy="8" r="2.5" fill="#4d7c0f" />
                 <circle cx="-20" cy="35" r="2.5" fill="#4d7c0f" />
                 <circle cx="15" cy="-37" r="2.5" fill="#4d7c0f" />
            </g>
        </svg>
      <span className="font-bold text-xl text-white">CyberNova</span>
    </div>
  );
}

export function ShieldCheckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  );
}

export function GlobeAltIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A11.953 11.953 0 0112 13.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253M18.716 14.253A9.004 9.004 0 0112 21" />
    </svg>
  );
}

export function MegaphoneIcon() {
  return (
      <svg xmlns="http://www.w.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 100 12h-3a7.5 7.5 0 00-7.5-7.5h1.5v-3h-1.5a7.5 7.5 0 007.5-7.5h3zM13.5 10.5h3m-3 0V15m0-4.5V6" />
      </svg>
  );
}

export function TwitterIcon() {
    return (
        <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 fill-current">
            <title>Twitter</title>
            <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
        </svg>
    );
}

export function LinkedInIcon() {
    return (
        <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 fill-current">
            <title>LinkedIn</title>
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
        </svg>
    );
}