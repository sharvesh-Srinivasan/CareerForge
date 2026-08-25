import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, FileText, Calendar, LineChart, ArrowRight, CheckCircle2 } from 'lucide-react';
import Logo from '../components/Logo';

const features = [
  {
    icon: <Briefcase className="w-6 h-6 text-primary" />,
    title: 'Application Pipeline',
    description: 'Track every job application from applied to offer in a clean, kanban-style timeline.'
  },
  {
    icon: <FileText className="w-6 h-6 text-primary" />,
    title: 'Smart Resume Manager',
    description: 'Upload multiple resume versions and see which one gets you the most callbacks.'
  },
  {
    icon: <Calendar className="w-6 h-6 text-primary" />,
    title: 'Automated Reminders',
    description: 'Never miss an OA or interview. Get email and WhatsApp reminders on time.'
  },
  {
    icon: <LineChart className="w-6 h-6 text-primary" />,
    title: 'Advanced Analytics',
    description: 'Visualize your conversion rates and track your placement progress beautifully.'
  }
];

const Landing = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-text-main selection:bg-primary-pale selection:text-primary">
      {/* Navbar */}
      <nav className="fixed w-full top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Logo size={28} />
            <span className="font-bold text-xl tracking-tight">CareerForge</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
              Log in
            </Link>
            <Link to="/register" className="text-sm font-medium bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50 via-white to-white"></div>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-primary text-sm font-medium mb-8 animate-fade-in border border-blue-100">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            The Ultimate Placement Tracker
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter mb-6 leading-[1.1] animate-slide-in-right">
            Crack Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Dream Placement</span>
          </h1>
          <p className="text-lg lg:text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in" style={{ animationDelay: '100ms' }}>
            A premium, lightning-fast tracker for your internship and full-time job hunt. Stop using messy spreadsheets and start taking control of your career.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '200ms' }}>
            <Link to="/register" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary text-white px-8 py-3.5 rounded-full font-medium hover:bg-primary-hover hover:scale-105 transition-all shadow-lg shadow-blue-500/25">
              Start Tracking Free
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats / Social Proof (Placeholder) */}
      <section className="border-y border-gray-100 bg-gray-50/50 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-8 lg:gap-24 text-center">
          <div>
            <div className="text-3xl font-bold text-black mb-1">10k+</div>
            <div className="text-sm font-medium text-gray-500">Applications Tracked</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-black mb-1">98%</div>
            <div className="text-sm font-medium text-gray-500">Interview Attendance</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-black mb-1">500+</div>
            <div className="text-sm font-medium text-gray-500">Offers Received</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4">Everything you need to succeed</h2>
            <p className="text-gray-500 text-lg">Designed specifically for Indian college students facing placement seasons.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="p-6 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow group">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-black text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-6">Ready to land your dream job?</h2>
          <p className="text-gray-400 text-lg mb-10">Join thousands of students who are already using CareerForge to organize their placement journey.</p>
          <Link to="/register" className="inline-flex items-center justify-center gap-2 bg-white text-black px-8 py-3.5 rounded-full font-medium hover:bg-gray-100 hover:scale-105 transition-all">
            Get Started Now
            <ArrowRight size={18} />
          </Link>
          <div className="mt-8 flex items-center justify-center gap-6 text-sm text-gray-400">
            <div className="flex items-center gap-1.5"><CheckCircle2 size={16} className="text-green-500" /> Free Forever</div>
            <div className="flex items-center gap-1.5"><CheckCircle2 size={16} className="text-green-500" /> No Credit Card Required</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <Logo size={20} />
            <span className="font-semibold text-black">CareerForge</span>
          </div>
          <div>
            &copy; {new Date().getFullYear()} CareerForge. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
