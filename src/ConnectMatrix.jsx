import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Code, Zap, Shield, Users, Sparkles, Terminal, Globe, Layers } from 'lucide-react';

export default function ConnectMatrix() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/95 backdrop-blur-lg border-b border-slate-700' : 'bg-transparent'}`}>
        <nav className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <Layers className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">
                Connect Matrix
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-slate-200 hover:text-white font-bold transition-colors">Home</a>
              <a href="#philosophy" className="text-slate-200 hover:text-white font-bold transition-colors">Philosophy</a>
              <a href="#services" className="text-slate-200 hover:text-white font-bold transition-colors">Services</a>
              <a href="#products" className="text-slate-200 hover:text-white font-bold transition-colors">Products</a>
              <a href="#contact" className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 hover:shadow-lg  transition-all">
                Get Started
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-4 bg-slate-900/95 rounded-lg p-4">
              <a href="#home" className="block text-slate-200 hover:text-white font-bold transition-colors">Home</a>
              <a href="#philosophy" className="block text-slate-200 hover:text-white font-bold transition-colors">Philosophy</a>
              <a href="#services" className="block text-slate-200 hover:text-white font-bold transition-colors">Services</a>
              <a href="#products" className="block text-slate-200 hover:text-white font-bold transition-colors">Products</a>
              {/* <a href="#contact" className="block px-6 py-2 bg-blue-600 text-white rounded-full text-center hover:bg-blue-700 transition-all">
                Get Started
              </a> */}
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section - Navy Blue */}
      <section id="home" className="relative pt-32 pb-20 px-6 overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 -left-4 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
          <div className="absolute top-0 -right-4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
          <div className="absolute -bottom-8 left-20 w-96 h-96 bg-blue-700 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600/20 border border-blue-500/30 rounded-full text-sm text-blue-200">
              <Sparkles className="w-4 h-4" />
              <span>Building technology for everyone</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-tight text-white">
              Tech <span className="text-blue-400">For The People,</span>
              <br />
              <span className="text-blue-300">By The People</span>
            </h1>
            
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Building innovative software applications and delivering expert services that empower communities and democratize technology.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <a 
                href="#services" 
                className="group px-8 py-4 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 hover:shadow-xl transition-all flex items-center justify-center space-x-2"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#products" 
                className="px-8 py-4 bg-white/10 border border-white/20 text-white rounded-full font-semibold hover:bg-white/20 transition-all"
              >
                View Products
              </a>
            </div>
          </div>

          {/* Floating Elements */}
          <div className="absolute top-40 left-10 w-20 h-20 bg-blue-500/30 rounded-lg rotate-12 blur-sm animate-pulse" />
          <div className="absolute bottom-40 right-10 w-32 h-32 bg-blue-600/30 rounded-full blur-sm animate-pulse" />
        </div>
      </section>

      {/* Philosophy Section - Cream White */}
      <section id="philosophy" className="py-20 px-6 relative bg-stone-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">Our Philosophy</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              We believe technology should serve everyone, built with transparency and community at its core.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: "Community-Driven",
                description: "Every application we build is designed with real user feedback, ensuring our solutions address actual needs rather than assumed problems."
              },
              {
                icon: Shield,
                title: "Open & Transparent",
                description: "We believe in building trust through transparency. Our development process is open, our intentions clear, and our commitment unwavering."
              },
              {
                icon: Zap,
                title: "Innovation for All",
                description: "Technology shouldn't be exclusive. We create accessible, intuitive software that empowers users regardless of technical expertise."
              }
            ].map((item, index) => (
              <div 
                key={index}
                className="group p-8 bg-white border border-slate-200 rounded-2xl hover:border-blue-400 hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section - Blue */}
      <section id="services" className="py-20 px-6 relative bg-blue-600">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Our Services</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Comprehensive solutions tailored to your unique challenges and opportunities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: Code,
                title: "Custom Development",
                description: "Bespoke software solutions built from the ground up to match your exact specifications and business requirements.",
                features: ["Full-stack web applications", "Mobile app development", "API design & development", "Database architecture"]
              },
              {
                icon: Layers,
                title: "System Integrations",
                description: "Seamlessly connect your existing tools and platforms to create a unified, efficient workflow.",
                features: ["Third-party API integration", "Data migration & syncing", "Legacy system modernization", "Automation solutions"]
              },
              {
                icon: Shield,
                title: "Technical Support",
                description: "Reliable, ongoing support to keep your systems running smoothly and your team productive.",
                features: ["24/7 monitoring & maintenance", "Bug fixes & updates", "Performance optimization", "Security audits"]
              },
              {
                icon: Terminal,
                title: "Strategic Consulting",
                description: "Expert guidance to help you navigate technology decisions and maximize your digital investments.",
                features: ["Technology stack selection", "Digital transformation roadmaps", "Architecture reviews", "Team training & workshops"]
              }
            ].map((service, index) => (
              <div 
                key={index}
                className="group p-8 bg-white rounded-2xl hover:shadow-2xl transition-all"
              >
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center flex-shrink-0">
                    <service.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2 text-slate-900">{service.title}</h3>
                    <p className="text-slate-600">{service.description}</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-3 text-slate-700">
                      <ArrowRight className="w-4 h-4 text-blue-600 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section - Silver Grey */}
      <section id="products" className="py-20 px-6 relative bg-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">Our Products</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Innovative applications developed with community needs in mind.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-3xl md:text-4xl font-bold leading-tight text-slate-900">
                Building Tomorrow's Tools
              </h3>
              <p className="text-lg text-slate-700 leading-relaxed">
                We're actively developing software applications designed to solve real-world problems. Each product is crafted with the same people-first philosophy that drives everything we do.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                Stay tuned as we prepare to launch solutions that make technology more accessible, efficient, and empowering for everyone.
              </p>
              <a 
                href="#contact" 
                className="inline-flex items-center space-x-2 px-8 py-4 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 hover:shadow-xl transition-all"
              >
                <span>Get Early Access</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-slate-300 to-slate-400 rounded-3xl border-2 border-slate-400 flex items-center justify-center overflow-hidden shadow-xl">
                <div className="relative z-10 text-center space-y-4">
                  <Globe className="w-24 h-24 mx-auto text-blue-600 animate-pulse" />
                  <p className="text-2xl font-bold text-slate-900">
                    LAUNCHING SOON
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Navy Blue */}
      <section id="contact" className="py-20 px-6 relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
        <div className="max-w-4xl mx-auto">
          <div className="relative p-12 bg-blue-900/40 border border-blue-700/50 rounded-3xl overflow-hidden backdrop-blur-sm">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-transparent" />
            
            <div className="relative z-10 text-center space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-white">Ready to Build Together?</h2>
              <p className="text-xl text-slate-200 max-w-2xl mx-auto">
                Let's create technology that truly serves your community. Whether you need custom development, integrations, or strategic guidance, we're here to help.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <a 
                  href="mailto:hello@connectmatrix.com" 
                  className="px-8 py-4 bg-white text-blue-950 rounded-full font-semibold hover:bg-slate-100 hover:shadow-xl transition-all"
                >
                  Get In Touch
                </a>
                <a 
                  href="#services" 
                  className="px-8 py-4 bg-white/10 border border-white/30 text-white rounded-full font-semibold hover:bg-white/20 transition-all"
                >
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Black with White Text */}
      <footer className="bg-black text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                  <Layers className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-white">
                  Connect Matrix
                </span>
              </div>
              <p className="text-slate-300 max-w-md">
                A technology company committed to building software for the people, by the people. Empowering communities through innovative, accessible solutions.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-white">Company</h4>
              <ul className="space-y-2 text-slate-300">
                <li><a href="#philosophy" className="hover:text-white transition-colors">Philosophy</a></li>
                <li><a href="#products" className="hover:text-white transition-colors">Products</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-white">Connect</h4>
              <ul className="space-y-2 text-slate-300">
                <li><a href="mailto:hello@connectmatrix.com" className="hover:text-white transition-colors">Email</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-white transition-colors">GitHub</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-700 text-center text-slate-400">
            <p>&copy; 2026 Connect Matrix. All rights reserved. Built for the people, by the people.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}