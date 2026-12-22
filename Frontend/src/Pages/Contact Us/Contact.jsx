import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Globe, Users, ChevronDown, CheckCircle, AlertCircle, RefreshCw, Send } from 'lucide-react';

import { API_BASE } from '../../config/api';

const INQUIRY_TIMEOUT_MS = 75_000;
const UNCONFIRMED_INQUIRY = 'We couldn’t confirm your inquiry.';

const submitInquiry = async (payload) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), INQUIRY_TIMEOUT_MS);

  try {
    const response = await fetch(`${API_BASE}/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data?.success !== true) {
      throw new Error(UNCONFIRMED_INQUIRY);
    }
    return data;
  } catch {
    throw new Error(UNCONFIRMED_INQUIRY);
  } finally {
    clearTimeout(timeout);
  }
};

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    companyUrl: '',
    region: '',
    projectDetails: '',
    lookingForJob: 'No',
  });
  const [selectedServices, setSelectedServices] = useState([]);

  const servicesList = [
    'Remote IT Resources',
    'Custom Software Development',
    'Web Development',
    'Mobile App Development',
    'AR/VR',
    'Gaming',
    'Cyber Security',
    'Other IT Services',
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (service) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  // TanStack Query mutation for form submission
  const submitMutation = useMutation({
    mutationFn: submitInquiry,
    retry: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    submitMutation.mutate({
      ...formData,
      services: selectedServices,
    });
  };

  const resetForm = () => {
    setFormData({
      fullName: '', email: '', phone: '', companyName: '',
      companyUrl: '', region: '', projectDetails: '', lookingForJob: 'No',
    });
    setSelectedServices([]);
    submitMutation.reset();
  };

  const inputClass =
    'w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 focus:bg-white transition-all duration-200 placeholder-gray-400';

  // ── Success State ────────────────────────────────────────────────────────────
  if (submitMutation.isSuccess) {
    return (
      <div className="pt-32 pb-24 bg-transparent font-sans text-gray-900 relative z-10">
        <div className="max-w-2xl mx-auto px-6 text-center animate-fadeInSlide">
          <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-teal-50 border-2 border-teal-200 text-teal-500 mb-8 mx-auto">
            <CheckCircle className="h-10 w-10" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-4">
            Inquiry Received
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed mb-4">
            Thank you, <span className="font-semibold text-gray-800">{formData.fullName}</span>! Your inquiry has been received.
          </p>
          <p className="text-sm text-gray-400 mb-10">
            Our engineering team will review your project details and get back to you at <span className="font-medium text-gray-600">{formData.email}</span> within 1–2 business days.
          </p>
          <button
            onClick={resetForm}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-teal-500 hover:bg-teal-600 text-white text-sm font-bold rounded-full shadow-md active:scale-95 transition-all duration-200"
          >
            Send Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-transparent font-sans text-gray-900 relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

        {/* ── Left: Contact Form ─────────────────────────────────────────────── */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <span className="text-[13px] font-bold tracking-widest text-teal-500 uppercase">Contact Us</span>
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 mt-2 sm:text-5xl">
              Get In Touch
            </h1>
            <p className="text-gray-500 mt-4 leading-relaxed">
              Tell us about your project. Our engineering team will evaluate your requirements and reach out within 1–2 business days.
            </p>
            <p className="mt-4 text-sm text-gray-600">
              <span className="font-semibold">Support:</span>{' '}
              <a href="mailto:support@heavixtech.com" className="font-semibold text-teal-700 underline hover:text-teal-800">support@heavixtech.com</a>
            </p>
          </div>

          {/* API error banner */}
          {submitMutation.isError && (
            <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-600">
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
              <span role="alert">
                {UNCONFIRMED_INQUIRY}{' '}
                <a href="mailto:support@heavixtech.com" className="font-semibold underline">
                  Email support@heavixtech.com
                </a>
                {' '}instead of submitting again.
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Full Name *</label>
                <input
                  type="text" name="fullName" required
                  value={formData.fullName} onChange={handleInputChange}
                  className={inputClass} placeholder="Enter your full name"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Email Address *</label>
                <input
                  type="email" name="email" required
                  value={formData.email} onChange={handleInputChange}
                  className={inputClass} placeholder="your@company.com"
                />
              </div>
            </div>

            {/* Phone + Region */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Phone Number *</label>
                <div className="flex bg-gray-50 border border-gray-200 rounded-xl overflow-hidden focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-100 transition-all duration-200">
                  <div className="flex items-center gap-1.5 px-3 bg-gray-100 border-r border-gray-200 text-xs font-bold text-gray-600 select-none shrink-0">
                    <span>🌍</span>
                    <ChevronDown className="h-3 w-3 text-gray-400" />
                  </div>
                  <input
                    type="tel" name="phone" required
                    value={formData.phone} onChange={handleInputChange}
                    className="w-full px-4 py-3 text-sm focus:outline-none bg-transparent"
                    placeholder="+1 (201) 555-0123"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Region *</label>
                <div className="relative">
                  <select
                    name="region" required
                    value={formData.region} onChange={handleInputChange}
                    className={`${inputClass} appearance-none cursor-pointer pr-10`}
                  >
                    <option value="" disabled>Select your region</option>
                    <option value="North America">North America</option>
                    <option value="Europe">Europe</option>
                    <option value="Middle East">Middle East</option>
                    <option value="Africa">Africa</option>
                    <option value="Asia Pacific">Asia Pacific</option>
                    <option value="Latin America">Latin America</option>
                  </select>
                  <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Company Name + URL */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Company Name *</label>
                <input
                  type="text" name="companyName" required
                  value={formData.companyName} onChange={handleInputChange}
                  className={inputClass} placeholder="Your organization name"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Company Website</label>
                <input
                  type="url" name="companyUrl"
                  value={formData.companyUrl} onChange={handleInputChange}
                  className={inputClass} placeholder="https://example.com"
                />
              </div>
            </div>

            {/* Services Checkboxes */}
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-3 uppercase tracking-wider">Services You Need *</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {servicesList.map((service) => (
                  <label
                    key={service}
                    className={`flex items-center gap-3 cursor-pointer text-sm font-medium px-4 py-3 rounded-xl border transition-all duration-200 select-none ${
                      selectedServices.includes(service)
                        ? 'bg-teal-50 border-teal-300 text-teal-800'
                        : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-teal-200 hover:bg-teal-50/40'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedServices.includes(service)}
                      onChange={() => handleCheckboxChange(service)}
                      className="h-4 w-4 rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                    />
                    {service}
                  </label>
                ))}
              </div>
            </div>

            {/* Project Details */}
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Project Details *</label>
              <textarea
                name="projectDetails" required rows={5}
                value={formData.projectDetails} onChange={handleInputChange}
                className={`${inputClass} resize-y`}
                placeholder="Describe your goals, requirements, timeline, and any specific technologies or integrations needed..."
              />
            </div>

            {/* Looking for job */}
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">I am looking for a job at HeavixTech *</label>
              <div className="flex gap-3">
                {['No', 'Yes'].map((opt) => (
                  <label
                    key={opt}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border text-sm font-bold cursor-pointer transition-all duration-200 select-none ${
                      formData.lookingForJob === opt
                        ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                        : 'bg-gray-50 border-gray-200 text-gray-500 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio" name="lookingForJob" value={opt}
                      checked={formData.lookingForJob === opt}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    {opt === 'No' ? '💼 No, I need a partner' : '🙋 Yes, I want to join'}
                  </label>
                ))}
              </div>
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={submitMutation.isPending}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-10 py-4 bg-teal-500 hover:bg-teal-600 disabled:opacity-60 text-white text-sm font-bold rounded-full shadow-lg hover:shadow-teal-200 transition-all duration-200 active:scale-95 cursor-pointer"
              >
                {submitMutation.isPending ? (
                  <><RefreshCw className="h-4 w-4 animate-spin" /> Submitting…</>
                ) : (
                  <><Send className="h-4 w-4" /> Submit Inquiry</>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* ── Right: Info Panels ─────────────────────────────────────────────── */}
        <div className="lg:col-span-5 space-y-10 lg:pl-6 lg:sticky lg:top-28">

          {/* Visual Card */}
          <div className="relative w-full aspect-[4/3] bg-gradient-to-br from-teal-50 to-blue-50 border border-teal-100 rounded-3xl p-8 flex flex-col justify-between overflow-hidden shadow-sm">
            <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full border border-teal-200/60" />
            <div className="absolute right-8 top-8 h-8 w-8 rounded-full bg-teal-300/20 border border-teal-400/30" />
            <div className="z-10">
              <span className="text-[11px] font-extrabold text-teal-600 uppercase tracking-widest bg-teal-100 px-3 py-1.5 rounded-full">
                PARTNER WITH US
              </span>
            </div>
            <div className="z-10 mt-8">
              <p className="text-2xl font-extrabold text-gray-800 leading-tight">
                Let's engineer your technical goals — together.
              </p>
              <p className="text-sm text-gray-500 mt-3 leading-relaxed">
                Contact our team for tailored pricing, service-level guarantees, or enterprise resource augmentation.
              </p>
            </div>
          </div>

          {/* Response Time Indicator */}
          <div className="flex items-start gap-4 p-5 bg-white border border-gray-100 rounded-2xl shadow-sm">
            <div className="h-10 w-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-500 shrink-0">
              <CheckCircle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900">Response within 1–2 Business Days</p>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">Every inquiry is reviewed by a senior solutions architect before we reach out.</p>
            </div>
          </div>

          {/* Global Presence */}
          <div className="flex gap-5 items-start">
            <div className="p-3 bg-teal-50 text-teal-600 rounded-2xl border border-teal-100 shrink-0">
              <Globe className="h-6 w-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-extrabold text-gray-900">Global Presence</h3>
              <p className="text-sm text-gray-500 leading-relaxed">We serve clients across 5 continents — North America, Europe, Middle East, Africa & Asia Pacific.</p>
              <a href="/about" className="inline-flex items-center px-4 py-2 border border-teal-500 hover:bg-teal-50 text-teal-700 text-xs font-bold rounded-full transition-all duration-200">
                Learn more
              </a>
            </div>
          </div>

          {/* Global Leaders */}
          <div className="flex gap-5 items-start">
            <div className="p-3 bg-teal-50 text-teal-600 rounded-2xl border border-teal-100 shrink-0">
              <Users className="h-6 w-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-extrabold text-gray-900">Global Leadership</h3>
              <p className="text-sm text-gray-500 leading-relaxed">Our capabilities are backed by diverse global leadership with deep domain expertise across industries.</p>
              <a href="/about#team" className="inline-flex items-center px-4 py-2 border border-teal-500 hover:bg-teal-50 text-teal-700 text-xs font-bold rounded-full transition-all duration-200">
                Meet the team
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;
