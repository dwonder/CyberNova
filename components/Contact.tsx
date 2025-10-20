import React, { useState } from 'react';
import AnimatedSection from './AnimatedSection';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Here you would typically send the data to a server
    console.log('Form Submitted:', formData);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <AnimatedSection className="py-20 md:py-32">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white">Thank You!</h2>
          <p className="text-lg text-gray-300 mt-4">
            Your message has been sent. We'll be in touch shortly.
          </p>
        </div>
      </AnimatedSection>
    );
  }

  return (
    <AnimatedSection className="py-20 md:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white">Start Your Technology Transformation</h2>
          <p className="text-lg text-gray-400 mt-4 max-w-3xl mx-auto">
            Ready to solve your business challenges? Tell us what you're looking for, and we'll connect you with an expert.
          </p>
        </div>
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="w-full bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-white focus:ring-2 focus:ring-green-500 focus:outline-none transition-all"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
                className="w-full bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-white focus:ring-2 focus:ring-green-500 focus:outline-none transition-all"
              />
            </div>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Your Company (Optional)"
              className="w-full bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-white focus:ring-2 focus:ring-green-500 focus:outline-none transition-all"
            />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your business challenge..."
              rows={5}
              required
              className="w-full bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-white focus:ring-2 focus:ring-green-500 focus:outline-none transition-all"
            ></textarea>
            <div className="text-center">
              <button
                type="submit"
                className="bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-10 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/30"
              >
                Send Message
              </button>
            </div>
          </form>
          <p className="text-center text-gray-500 mt-12 text-lg italic">
            "The Architecture of Modern Business."
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Contact;