import React from 'react';
import AnimatedSection from './AnimatedSection';
import { CASE_STUDIES_DATA } from '../constants';
import { CaseStudy } from '../types';

const CaseStudyCard: React.FC<{ study: CaseStudy; index: number }> = ({ study, index }) => {
  const gradientColors = [
    'from-green-500 to-yellow-500',
    'from-lime-500 to-green-500',
    'from-yellow-500 to-amber-500',
  ];

  return (
    <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800 h-full flex flex-col">
      <div className={`p-8 flex-grow flex flex-col`}>
        <h3 className="text-2xl font-bold text-white mb-3">{study.client}</h3>
        <div className="space-y-4 text-gray-400">
          <div>
            <h4 className="font-semibold text-gray-200">Problem:</h4>
            <p>{study.problem}</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-200">Solution:</h4>
            <p>{study.solution}</p>
          </div>
          <div>
            <h4 className="font-semibold text-green-400">Result:</h4>
            <p className="text-gray-300">{study.result}</p>
          </div>
        </div>
      </div>
       <div className={`h-2 bg-gradient-to-r ${gradientColors[index % gradientColors.length]}`}></div>
    </div>
  );
};

const CaseStudies: React.FC = () => {
  return (
    <AnimatedSection className="py-20 md:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white">Our Success Stories</h2>
          <p className="text-lg text-gray-400 mt-4 max-w-3xl mx-auto">
            We deliver tangible results that drive growth and secure futures.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {CASE_STUDIES_DATA.map((study, index) => (
            <CaseStudyCard key={study.client} study={study} index={index} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

export default CaseStudies;