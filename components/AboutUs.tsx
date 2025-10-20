import React from 'react';
import AnimatedSection from './AnimatedSection';
import { TEAM_MEMBERS_DATA } from '../constants';
import { TeamMember } from '../types';

const TeamMemberCard: React.FC<{ member: TeamMember }> = ({ member }) => (
  <div className="text-center group">
    <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-slate-700 group-hover:border-green-500 transition-all duration-300 transform group-hover:scale-105">
      <img src={member.imageUrl} alt={member.name} className="w-full h-full object-cover" />
    </div>
    <h3 className="text-xl font-bold text-white mt-6">{member.name}</h3>
    <p className="text-green-400 font-medium">{member.role}</p>
    <p className="text-gray-400 mt-2 text-sm max-w-xs mx-auto">{member.bio}</p>
  </div>
);

const AboutUs: React.FC = () => {
  return (
    <AnimatedSection className="py-20 md:py-32 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white">Who We Are</h2>
          <div className="mt-8 max-w-4xl mx-auto text-lg text-gray-300 space-y-6">
            <p>
              <span className="text-green-400 font-semibold">Our Mission:</span> To be the leading technology partner for businesses, solving their most pressing challenges in procurement, marketing, and security through the intelligent integration of advanced solutions.
            </p>
            <p>
              <span className="text-green-400 font-semibold">Our Approach:</span> We don't just sell software; we build and connect entire digital ecosystems. Using AI and automation, we reduce errors, free up resources, and create new opportunities for growth, delivering secure, transparent, and efficient results.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {TEAM_MEMBERS_DATA.map((member) => (
            <TeamMemberCard key={member.name} member={member} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

export default AboutUs;