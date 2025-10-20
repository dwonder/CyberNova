import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-grid-slate-800/20 [mask-image:linear-gradient(to_bottom,white_5%,transparent_90%)]"></div>
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-900/50 rounded-full filter blur-3xl animate-blob"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-900/50 rounded-full filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>
      <style>{`
        .animate-blob {
          animation: blob 8s infinite;
        }
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animation-delay-4000 {
            animation-delay: -4s;
        }
      `}</style>
      <div className="relative z-10 container mx-auto px-6">
        <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-4">
          The Architecture of <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-yellow-400">
            Modern Business.
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
          Cybernova integrates AI-driven marketing, secure procurement ecosystems, and advanced cybersecurity to build your competitive edge.
        </p>
        <a
          href="#contact"
          className="bg-green-600 hover:bg-green-500 text-white font-bold py-4 px-10 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/30"
        >
          Schedule Your Technology Consultation
        </a>
      </div>
    </section>
  );
};

export default Hero;