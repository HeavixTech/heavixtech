import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Sparkles } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API request delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', message: '' });

      // Reset success message after 4 seconds
      setTimeout(() => setSubmitSuccess(false), 4000);
    }, 1200);
  };

  return (
    <section className="bg-transparent py-12 sm:py-20 lg:py-24 px-6 lg:px-8 max-w-7xl mx-auto font-sans relative z-10">

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* Left Column: Heading and Info */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="text-[13px] font-bold tracking-widest text-teal-500 uppercase flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-teal-500" /> PARTNER WITH US
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-gray-900 mt-2 leading-[1.1]">
              Ready to build something <span className="text-teal-500">exceptional</span>?
            </h2>
          </div>

          <p className="text-base text-gray-500 leading-relaxed max-w-md">
            Whether you need custom web systems, mobile products, or Generative AI integrations, our senior team is ready to deliver. Get in touch to schedule a technical discovery call.
          </p>

          <div className="pt-6 space-y-4">

            {/* Email contact */}
            <div className="flex items-center gap-4 group">
              <div className="p-3 bg-white border border-gray-150 rounded-xl shadow-sm text-teal-600 group-hover:bg-teal-50 group-hover:border-teal-200 transition-all duration-300">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Email Us</p>
                <a href="mailto:support@heavixtech.com" className="text-sm font-semibold text-gray-800 hover:text-blue-600 transition-colors">
                  support@heavixtech.com
                </a>
              </div>
            </div>

            {/* Phone contact */}
            <div className="flex items-center gap-4 group">
              <div className="p-3 bg-white border border-gray-150 rounded-xl shadow-sm text-teal-600 group-hover:bg-teal-50 group-hover:border-teal-200 transition-all duration-300">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Call Us</p>
                <a href="tel:+12015550123" className="text-sm font-semibold text-gray-800 hover:text-blue-600 transition-colors">
                  +1 (201) 555-0123
                </a>
              </div>
            </div>

            {/* Headquarters contact */}
            <div className="flex items-center gap-4 group">
              <div className="p-3 bg-white border border-gray-150 rounded-xl shadow-sm text-teal-600 group-hover:bg-teal-50 group-hover:border-teal-200 transition-all duration-300">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Headquarters</p>
                <p className="text-sm font-semibold text-gray-800">
                  New York City, NY
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Right Column: Form Container */}
        <div className="lg:col-span-7">
          <div className="bg-white border border-gray-150 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm hover:shadow-md transition-all duration-300">

            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Quick Inquiry
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-xs font-semibold text-gray-500 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 border border-gray-150 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 focus:bg-white transition-all duration-250 text-gray-800"
                  placeholder="Enter your name"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-xs font-semibold text-gray-500 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 border border-gray-150 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 focus:bg-white transition-all duration-250 text-gray-800"
                  placeholder="name@company.com"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-gray-500 mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="4"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 border border-gray-150 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 focus:bg-white transition-all duration-250 text-gray-800 resize-none"
                  placeholder="Tell us briefly about your goals..."
                />
              </div>

              {/* Submit / Success display */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting || submitSuccess}
                  className={`w-full py-3.5 px-6 rounded-full text-sm font-semibold tracking-wide flex items-center justify-center gap-2 transition-all duration-250 active:scale-[0.98] cursor-pointer ${submitSuccess
                      ? 'bg-emerald-500 text-white shadow-md'
                      : 'bg-teal-500 hover:bg-teal-600 text-white shadow-md hover:shadow-lg'
                    }`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </span>
                  ) : submitSuccess ? (
                    'Inquiry Sent! Thank You.'
                  ) : (
                    <>
                      Send Message <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>

      </div>

    </section>
  );
};

export default Contact;
