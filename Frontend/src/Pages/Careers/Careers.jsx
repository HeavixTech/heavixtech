import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import {
  Sparkles, ArrowRight, FileText, Search, MessageSquare, Rocket,
  Globe, Users, Laptop, TrendingUp, Award, Heart, Coffee, GraduationCap,
  Plane, Dumbbell, Wallet, Home, Stethoscope, Gift, MapPin, Briefcase,
  ChevronRight, RefreshCw, AlertCircle, CheckCircle2, ChevronDown, X
} from 'lucide-react';

const API_BASE = 'http://localhost:5000/api';

const Careers = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    position: '',
    linkedin: '',
    message: '',
  });
  const [selectedJob, setSelectedJob] = useState(null);

  // 1. Fetch Job Postings via TanStack Query
  const { data: openPositions = [], isLoading, isError, refetch } = useQuery({
    queryKey: ['jobs'],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/jobs`);
      if (!res.ok) throw new Error('Failed to load job listings');
      return res.json();
    },
  });

  // 2. Submit Application mutation via TanStack Query
  const applyMutation = useMutation({
    mutationFn: async (payload) => {
      const res = await fetch(`${API_BASE}/applications`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Submission failed');
      return data;
    },
    onSuccess: (data) => {
      toast.success('Application submitted successfully!');
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to submit application');
    },
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.position) {
      toast.error('Please select a position to apply for.');
      return;
    }
    applyMutation.mutate(formData);
  };

  const resetForm = () => {
    setFormData({ fullName: '', email: '', phone: '', position: '', linkedin: '', message: '' });
    applyMutation.reset();
  };

  // ─── Job Detail Modal ─────────────────────────────────────────────────────
  const JobDetailModal = ({ job, onClose }) => {
    const handleApply = () => {
      setFormData(prev => ({ ...prev, position: job.title }));
      onClose();
      setTimeout(() => document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    };

    return (
      <div
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-gray-900/40 backdrop-blur-sm p-0 sm:p-4"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <div className="bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto animate-fadeInSlide">

          {/* Modal Header */}
          <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-6 pt-6 pb-5 rounded-t-3xl z-10">
            {/* Drag handle on mobile */}
            <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-5 sm:hidden" />

            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h2 className="text-xl font-extrabold text-gray-900 leading-tight">{job.title}</h2>
                <div className="flex flex-wrap items-center gap-2 mt-2.5">
                  <span className="inline-flex items-center text-[11px] font-bold uppercase tracking-wide text-teal-700 bg-teal-50 border border-teal-200 px-2.5 py-1 rounded-full">
                    {job.department}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                    <MapPin className="h-3.5 w-3.5" /> {job.location}
                  </span>
                  <span className="inline-flex items-center text-xs font-semibold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
                    {job.type}
                  </span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="px-6 py-6 space-y-7">

            {/* About the Role */}
            {job.description && (
              <div>
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">About the Role</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{job.description}</p>
              </div>
            )}

            {/* Key Responsibilities */}
            {job.responsibilities && job.responsibilities.length > 0 && (
              <div>
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Key Responsibilities</h3>
                <ul className="space-y-3">
                  {job.responsibilities.map((r, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                      <span className="mt-1.5 flex-shrink-0 h-5 w-5 rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center">
                        <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
                      </span>
                      <span className="leading-relaxed">{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* No details fallback */}
            {!job.description && (!job.responsibilities || job.responsibilities.length === 0) && (
              <div className="text-center py-8 text-gray-400">
                <Briefcase className="h-10 w-10 mx-auto mb-2 opacity-20" />
                <p className="text-sm">Full job details coming soon.</p>
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="sticky bottom-0 bg-white border-t border-gray-100 px-6 py-4 flex gap-3 rounded-b-3xl">
            <button
              onClick={onClose}
              className="flex-1 py-3 rounded-2xl border border-gray-200 text-gray-600 text-sm font-bold hover:bg-gray-50 transition-colors"
            >
              Close
            </button>
            <button
              onClick={handleApply}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold transition-colors shadow-sm shadow-teal-600/20"
            >
              Apply for this Role <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  const hiringSteps = [
    {
      step: '01',
      icon: <FileText className="h-6 w-6 text-teal-600" />,
      title: 'Submit Application',
      description: 'Share your resume, portfolio, and the role you are interested in through our streamlined application portal.',
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=600',
    },
    {
      step: '02',
      icon: <Search className="h-6 w-6 text-blue-600" />,
      title: 'Expert Evaluation',
      description: 'Our technical leads review your experience, skills, and project history to ensure the right mutual fit.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600',
    },
    {
      step: '03',
      icon: <MessageSquare className="h-6 w-6 text-indigo-600" />,
      title: 'Personal Interview',
      description: 'Meet with hiring managers and team members to discuss your expertise, aspirations, and our culture.',
      image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=600',
    },
    {
      step: '04',
      icon: <Rocket className="h-6 w-6 text-amber-500" />,
      title: 'Seamless Onboarding',
      description: 'Receive a structured onboarding plan, mentorship, and the tools you need to hit the ground running.',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600',
    },
  ];

  const careerPathways = [
    {
      level: 'Associate Software Engineer',
      description: 'Hone your skills with impactful projects and guided mentorship from senior engineers.',
      icon: <GraduationCap className="h-5 w-5" />,
    },
    {
      level: 'Software Engineer',
      description: 'Deliver innovative solutions with confidence across full-stack and cloud-native systems.',
      icon: <Laptop className="h-5 w-5" />,
    },
    {
      level: 'Senior Software Engineer',
      description: 'Lead by expertise and technical mastery, architecting scalable enterprise platforms.',
      icon: <Award className="h-5 w-5" />,
    },
    {
      level: 'Associate Team Lead',
      description: 'Mentor peers, manage workflows, and coordinate cross-functional delivery sprints.',
      icon: <Users className="h-5 w-5" />,
    },
    {
      level: 'Team Lead',
      description: 'Drive team success with vision, strategy, and hands-on technical leadership.',
      icon: <TrendingUp className="h-5 w-5" />,
    },
  ];

  const globalHighlights = [
    {
      icon: <Globe className="h-6 w-6 text-teal-600" />,
      title: 'A Truly Global Workforce',
      description: 'From North America to the Middle East and APAC, our engineers and innovators span the globe.',
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=500',
    },
    {
      icon: <Users className="h-6 w-6 text-blue-600" />,
      title: 'Diverse Perspectives',
      description: 'Our team\'s varied cultural and professional backgrounds drive creativity and innovation.',
      image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=500',
    },
    {
      icon: <Laptop className="h-6 w-6 text-indigo-600" />,
      title: 'Seamless Collaboration',
      description: 'Leveraging cutting-edge tools and a unified vision, we overcome borders to deliver excellence.',
      image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=500',
    },
    {
      icon: <MapPin className="h-6 w-6 text-amber-500" />,
      title: 'Opportunities Without Limits',
      description: 'No matter where you are, HeavixTech offers roles that let you contribute and grow globally.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=500',
    },
  ];

  const cultureImages = [
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=400',
  ];

  const benefits = [
    { label: 'Competitive Salary', icon: <Wallet className="h-4 w-4" /> },
    { label: 'Health & Wellness Programs', icon: <Stethoscope className="h-4 w-4" /> },
    { label: 'Work from Home Options', icon: <Home className="h-4 w-4" /> },
    { label: 'Paid Leaves', icon: <Plane className="h-4 w-4" /> },
    { label: 'Skill Development Programs', icon: <GraduationCap className="h-4 w-4" /> },
    { label: 'Performance Bonuses', icon: <Gift className="h-4 w-4" /> },
    { label: 'Tech Allowances', icon: <Laptop className="h-4 w-4" /> },
    { label: 'World-Class Gyms', icon: <Dumbbell className="h-4 w-4" /> },
    { label: 'Workation Opportunities', icon: <Globe className="h-4 w-4" /> },
    { label: 'Diverse Work Culture', icon: <Heart className="h-4 w-4" /> },
    { label: 'Fuel Allowance', icon: <Coffee className="h-4 w-4" /> },
    { label: 'OPD & IPD Benefits', icon: <Stethoscope className="h-4 w-4" /> },
  ];

  // ── Success screen ────────────────────────────────────────────────────────────
  if (applyMutation.isSuccess) {
    return (
      <div className="pt-32 pb-24 bg-transparent font-sans text-gray-900 relative z-10">
        {selectedJob && <JobDetailModal job={selectedJob} onClose={() => setSelectedJob(null)} />}
        <div className="max-w-2xl mx-auto px-6 text-center animate-fadeInSlide">
          <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-teal-50 border-2 border-teal-200 text-teal-500 mb-8 mx-auto">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-4">Application Submitted!</h1>
          <p className="text-gray-500 text-lg leading-relaxed mb-4">
            Thank you for applying, <span className="font-semibold text-gray-800">{formData.fullName}</span>!
          </p>
          <p className="text-sm text-gray-400 mb-10">
            We have received your application for the <span className="font-semibold text-gray-700">{formData.position}</span> position. Our recruitment team will review it and follow up at <span className="font-medium text-gray-600">{formData.email}</span> within 3-5 business days.
          </p>
          <button
            onClick={resetForm}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-teal-500 hover:bg-teal-600 text-white text-sm font-bold rounded-full shadow-md active:scale-95 transition-all duration-200"
          >
            Return to Career Options
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-transparent font-sans text-gray-900 relative z-10">
      {/* Job Detail Modal */}
      {selectedJob && <JobDetailModal job={selectedJob} onClose={() => setSelectedJob(null)} />}

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="animate-fadeInSlide">
            <span className="text-[13px] font-bold tracking-widest text-teal-500 uppercase flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-teal-500" /> Careers
            </span>
            <h1 className="text-4xl font-extrabold text-gray-900 mt-3 sm:text-5xl lg:text-[3.25rem] leading-[1.08] tracking-tight">
              Where People Drive Innovation
            </h1>
            <p className="text-lg text-gray-500 mt-6 leading-relaxed max-w-xl">
              We&apos;re more than a workplace—we&apos;re a people-first community that grows stronger together. Join HeavixTech and build the future of enterprise technology.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#apply"
                className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold px-6 py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-teal-600/20 hover:shadow-teal-600/30 hover:-translate-y-0.5"
              >
                Apply at HeavixTech
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#open-positions"
                className="inline-flex items-center gap-2 bg-white border border-gray-200 hover:border-teal-200 text-gray-700 hover:text-teal-700 text-sm font-bold px-6 py-3.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
              >
                Explore Opportunities
              </a>
            </div>
          </div>

          <div className="relative animate-fadeInSlide">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-gray-900/10 border border-gray-150 aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=900"
                alt="HeavixTech team collaborating"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white border border-gray-150 rounded-2xl p-5 shadow-xl hidden sm:block">
              <p className="text-3xl font-extrabold text-teal-600">150+</p>
              <p className="text-xs font-semibold text-gray-500 mt-1 uppercase tracking-wider">Global Team Members</p>
            </div>
          </div>
        </div>
      </section>

      {/* Hiring Process */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-24 border-t border-gray-150 pt-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[13px] font-bold tracking-widest text-teal-500 uppercase">
            Your Path to Joining HeavixTech
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3 tracking-tight">
            A Transparent, Professional Hiring Journey
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {hiringSteps.map((item, idx) => (
            <div
              key={idx}
              className="group bg-white border border-gray-150 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-teal-150 transition-all duration-300 hover:-translate-y-1.5"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm border border-gray-100 rounded-xl p-2.5 shadow-sm">
                  {item.icon}
                </div>
                <span className="absolute top-4 right-4 text-[11px] font-bold text-white bg-slate-900/70 backdrop-blur-sm px-2.5 py-1 rounded-full">
                  Step {item.step}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 mt-2 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Career Pathways */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-24 border-t border-gray-150 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <span className="text-[13px] font-bold tracking-widest text-teal-500 uppercase">
              Career Pathways
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3 tracking-tight">
              Your Growth, Our Priority
            </h2>
            <p className="text-gray-500 mt-4 leading-relaxed">
              At HeavixTech, we provide a clear and rewarding path to help you achieve your professional aspirations. Every milestone is designed to elevate your impact.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 mt-6 text-sm font-bold text-teal-600 hover:text-teal-700 group transition-colors"
            >
              Learn About Our Culture
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute left-[27px] top-8 bottom-8 w-0.5 bg-gradient-to-b from-teal-200 via-blue-200 to-amber-200 hidden sm:block" />
            <div className="space-y-4">
              {careerPathways.map((path, idx) => (
                <div
                  key={idx}
                  className="relative flex gap-5 bg-white border border-gray-150 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-teal-150 transition-all duration-300 group"
                >
                  <div className="relative z-10 shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-teal-50 to-blue-50 border border-teal-100 flex items-center justify-center text-teal-600 group-hover:scale-105 transition-transform">
                    {path.icon}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {path.level}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1 leading-relaxed">{path.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Global Careers */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-24 border-t border-gray-150 pt-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[13px] font-bold tracking-widest text-teal-500 uppercase">
            Global Careers
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3 tracking-tight">
            Connecting Talent Across the World
          </h2>
          <p className="text-gray-500 mt-4 leading-relaxed">
            At HeavixTech, we take pride in our global presence, bringing together talented individuals from diverse cultures and regions to create impactful solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {globalHighlights.map((item, idx) => (
            <div
              key={idx}
              className="group flex flex-col sm:flex-row bg-white border border-gray-150 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-teal-150 transition-all duration-300"
            >
              <div className="relative sm:w-44 shrink-0 aspect-[4/3] sm:aspect-auto overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col justify-center">
                <div className="p-2.5 bg-slate-50 border border-gray-100 rounded-xl w-fit mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 mt-2 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Culture & Lifestyle Gallery */}
      <section className="mb-24 border-t border-b border-gray-150 pt-20 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
          <span className="text-[13px] font-bold tracking-widest text-teal-500 uppercase">
            Culture & Lifestyle
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3 tracking-tight max-w-2xl">
            Experience a Vibrant Work Culture
          </h2>
          <p className="text-gray-500 mt-4 max-w-2xl leading-relaxed">
            We celebrate creativity, collaboration, and milestones through unforgettable moments that make HeavixTech a place people love to work.
          </p>
        </div>

        <div className="space-y-6">
          <div className="relative flex overflow-hidden py-2">
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-50/80 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-50/80 to-transparent z-10 pointer-events-none" />
            <div className="flex gap-5 animate-marquee-left">
              {[...cultureImages, ...cultureImages].map((img, idx) => (
                <div key={idx} className="shrink-0 w-72 h-48 rounded-2xl overflow-hidden border border-gray-150 shadow-sm">
                  <img src={img} alt="HeavixTech culture" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              ))}
            </div>
          </div>
          <div className="relative flex overflow-hidden py-2">
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-50/80 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-50/80 to-transparent z-10 pointer-events-none" />
            <div className="flex gap-5 animate-marquee-right">
              {[...cultureImages.slice().reverse(), ...cultureImages.slice().reverse()].map((img, idx) => (
                <div key={idx} className="shrink-0 w-72 h-48 rounded-2xl overflow-hidden border border-gray-150 shadow-sm">
                  <img src={img} alt="HeavixTech lifestyle" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[13px] font-bold tracking-widest text-teal-500 uppercase">
            Benefits
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3 tracking-tight">
            Why Join Us: Unlock Growth, Impact, and Opportunities
          </h2>
        </div>

        <div className="relative overflow-hidden py-4">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-slate-50/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-slate-50/80 to-transparent z-10 pointer-events-none" />
          <div className="flex gap-4 animate-marquee-left">
            {[...benefits, ...benefits, ...benefits].map((benefit, idx) => (
              <div
                key={idx}
                className="shrink-0 flex items-center gap-2.5 bg-white border border-gray-150 rounded-full px-5 py-3 shadow-sm hover:shadow-md hover:border-teal-150 transition-all duration-300"
              >
                <span className="text-teal-600">{benefit.icon}</span>
                <span className="text-sm font-semibold text-gray-700 whitespace-nowrap">{benefit.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="open-positions" className="max-w-7xl mx-auto px-6 lg:px-8 mb-24 border-t border-gray-150 pt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-[13px] font-bold tracking-widest text-teal-500 uppercase flex items-center gap-1.5">
              <Briefcase className="h-4 w-4" /> Open Positions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3 tracking-tight">
              Current Opportunities
            </h2>
          </div>
          <p className="text-sm text-gray-500 max-w-md">
            Find a role that matches your skills and ambitions. We&apos;re always looking for exceptional talent.
          </p>
        </div>

        <div className="space-y-3">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <RefreshCw className="h-7 w-7 text-teal-500 animate-spin" />
            </div>
          ) : isError ? (
            <div className="flex items-center gap-2 text-red-500 justify-center py-6">
              <AlertCircle className="h-5 w-5" />
              <span className="text-sm font-semibold">Failed to load job listings. Please refresh.</span>
            </div>
          ) : openPositions.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-gray-200 rounded-2xl text-gray-400">
              <Briefcase className="h-10 w-10 mx-auto mb-2 opacity-30 text-gray-600" />
              <p className="text-sm font-semibold">No open roles currently</p>
              <p className="text-xs mt-1">Please submit a general application below.</p>
            </div>
          ) : (
            openPositions.map((job) => (
              <button
                key={job._id}
                onClick={() => setSelectedJob(job)}
                className="group w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-gray-150 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:border-teal-200 transition-all duration-300 cursor-pointer"
              >
                <div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {job.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 mt-2">
                    <span className="text-xs font-semibold text-teal-600 bg-teal-50 border border-teal-100 px-2.5 py-1 rounded-full">
                      {job.department}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {job.location}
                    </span>
                    <span className="text-xs text-gray-400">{job.type}</span>
                  </div>
                  {job.description && (
                    <p className="text-xs text-gray-400 mt-2 leading-relaxed line-clamp-1">{job.description}</p>
                  )}
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-600 bg-teal-50 border border-teal-200 px-4 py-2 rounded-xl group-hover:bg-teal-600 group-hover:text-white group-hover:border-teal-600 transition-all duration-200 shrink-0">
                  View Details <ChevronRight className="h-4 w-4" />
                </span>
              </button>
            ))
          )}
        </div>
      </section>

      {/* Application Form */}
      <section id="apply" className="max-w-7xl mx-auto px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white border border-gray-150 rounded-3xl overflow-hidden shadow-sm">
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 p-10 lg:p-12 text-white flex flex-col justify-between">
            <div>
              <span className="text-[13px] font-bold tracking-widest text-teal-300 uppercase">
                Apply Now
              </span>
              <h2 className="text-3xl font-extrabold mt-3 tracking-tight leading-tight">
                Ready to Shape the Future with Us?
              </h2>
              <p className="text-slate-300 mt-4 text-sm leading-relaxed">
                Submit your application and our talent acquisition team will reach out within 3–5 business days.
              </p>
            </div>
            <div className="mt-10 space-y-4">
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                  <Globe className="h-4 w-4 text-teal-300" />
                </div>
                Remote & hybrid roles worldwide
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                  <Heart className="h-4 w-4 text-teal-300" />
                </div>
                People-first culture & mentorship
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-8 lg:p-12">
            {applyMutation.isError && (
              <div className="flex items-start gap-2.5 bg-red-50 border border-red-100 rounded-xl p-3.5 mb-6 text-xs font-semibold text-red-600 animate-fadeIn">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{applyMutation.error?.message || 'Failed to submit application. Please try again.'}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">
                    Full Name*
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full bg-gray-50 border border-gray-150 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-teal-500 focus:bg-white transition-all"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">
                    Email*
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-gray-50 border border-gray-150 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-teal-500 focus:bg-white transition-all"
                    placeholder="you@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="phone" className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">
                    Phone Number*
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-gray-50 border border-gray-150 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-teal-500 focus:bg-white transition-all"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div>
                  <label htmlFor="position" className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">
                    Position Applied For*
                  </label>
                  <div className="relative">
                    <select
                      id="position"
                      name="position"
                      required
                      value={formData.position}
                      onChange={handleInputChange}
                      className="w-full bg-gray-50 border border-gray-150 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-teal-500 focus:bg-white transition-all appearance-none cursor-pointer text-gray-700"
                    >
                      <option value="">Select a role</option>
                      {openPositions.map((job) => (
                        <option key={job._id} value={job.title}>{job.title}</option>
                      ))}
                      <option value="Other">Other / General Application</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="linkedin" className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">
                  LinkedIn Profile
                </label>
                <input
                  type="url"
                  id="linkedin"
                  name="linkedin"
                  value={formData.linkedin}
                  onChange={handleInputChange}
                  className="w-full bg-gray-50 border border-gray-150 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-teal-500 focus:bg-white transition-all"
                  placeholder="https://linkedin.com/in/yourprofile"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">
                  Cover Letter / Message*
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full bg-gray-50 border border-gray-150 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-teal-500 focus:bg-white transition-all resize-none"
                  placeholder="Tell us about your experience and why you'd like to join HeavixTech..."
                />
              </div>

              <button
                type="submit"
                disabled={applyMutation.isPending}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white text-sm font-bold px-8 py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-teal-600/20 hover:-translate-y-0.5 cursor-pointer"
              >
                {applyMutation.isPending ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Submitting Application...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Application</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-600 via-teal-700 to-blue-700 p-10 lg:p-16 text-center text-white">
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }} />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready To Get Started?
            </h2>
            <p className="text-teal-100 mt-4 leading-relaxed">
              Connect with us to explore how you can grow your career at HeavixTech and deliver exceptional technology alongside world-class teams.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="#apply"
                className="inline-flex items-center gap-2 bg-white text-teal-700 hover:bg-teal-50 text-sm font-bold px-6 py-3.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
              >
                Apply at HeavixTech
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white text-sm font-bold px-6 py-3.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
              >
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Careers;
