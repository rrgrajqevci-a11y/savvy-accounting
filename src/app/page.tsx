"use client";

import { useState } from "react";
import {
  BookOpen,
  FileText,
  TrendingUp,
  Users,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  Star,
  ChevronRight,
  Menu,
  X,
  ArrowRight,
  Shield,
  Clock,
  MessageSquare,
  DollarSign,
} from "lucide-react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Why Us", href: "#why-us" },
    { label: "Reviews", href: "#reviews" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  const services = [
    {
      icon: <BookOpen className="w-7 h-7" />,
      title: "Bookkeeping",
      description:
        "Keep your finances organized and up-to-date with accurate, real-time records that give you full visibility into your business.",
    },
    {
      icon: <FileText className="w-7 h-7" />,
      title: "Tax Preparation",
      description:
        "Maximize deductions and stay fully compliant. We handle every detail so you never miss a deadline or overpay.",
    },
    {
      icon: <TrendingUp className="w-7 h-7" />,
      title: "Business Consulting",
      description:
        "Grow your business with smarter financial decisions backed by expert analysis and strategic guidance.",
    },
    {
      icon: <Users className="w-7 h-7" />,
      title: "Payroll Services",
      description:
        "Reliable payroll done right, every time — so your team gets paid accurately and on schedule, without hassle.",
    },
  ];

  const whyUs = [
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: "Transparent Pricing",
      description: "No hidden fees. You always know exactly what you're paying for.",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Fast Response Times",
      description: "We respond promptly so your questions never go unanswered.",
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "No Confusing Jargon",
      description: "We communicate clearly, in plain language you can actually understand.",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Personalized Service",
      description: "Every client gets dedicated attention tailored to their unique situation.",
    },
  ];

  const reviews = [
    {
      name: "Sarah M.",
      role: "Small Business Owner",
      rating: 5,
      text: "Savvy Accounting made everything simple and stress-free. They handled our books and tax filings with total professionalism. Highly recommend.",
    },
    {
      name: "James R.",
      role: "Freelance Consultant",
      rating: 5,
      text: "I finally understand my own finances thanks to this team. Clear reports, quick replies, and no jargon. Exactly what I needed.",
    },
    {
      name: "Linda K.",
      role: "Restaurant Owner",
      rating: 5,
      text: "Their payroll service is flawless. My staff gets paid on time, every time. I trust Savvy Accounting completely with my business.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-[#1e3a5f] rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-[#4caf82]" />
            </div>
            <span className="text-xl font-bold text-[#1e3a5f] tracking-tight">
              Savvy<span className="text-[#4caf82]">.</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-gray-600 hover:text-[#1e3a5f] text-sm font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 bg-[#1e3a5f] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#16304f] transition-colors"
          >
            Free Consultation
          </a>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block text-gray-700 font-medium py-1"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="block bg-[#1e3a5f] text-white text-center px-5 py-3 rounded-lg font-semibold mt-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Free Consultation
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-28 pb-24 bg-gradient-to-br from-[#f0f4f9] via-white to-[#f0faf5] relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
          <div className="absolute top-20 right-20 w-96 h-96 rounded-full bg-[#1e3a5f]" />
          <div className="absolute bottom-20 right-60 w-64 h-64 rounded-full bg-[#4caf82]" />
        </div>

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#4caf82]/10 text-[#2e7d5a] px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <CheckCircle className="w-4 h-4" />
              Trusted by 500+ clients
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-[#1e3a5f] leading-tight mb-5">
              Smart finances.<br />
              <span className="text-[#4caf82]">Clear direction.</span><br />
              Real growth.
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-md leading-relaxed">
              Helping individuals and businesses stay organized, compliant, and profitable — without the stress.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-[#1e3a5f] text-white px-7 py-4 rounded-xl font-bold text-base hover:bg-[#16304f] transition-all hover:shadow-lg hover:shadow-[#1e3a5f]/20"
              >
                Get a Free Consultation
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 border-2 border-[#1e3a5f] text-[#1e3a5f] px-7 py-4 rounded-xl font-bold text-base hover:bg-[#1e3a5f] hover:text-white transition-all"
              >
                See Our Services
              </a>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-6 mt-10 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-2xl font-extrabold text-[#1e3a5f]">15+</div>
                <div className="text-xs text-gray-500 font-medium">Years Experience</div>
              </div>
              <div className="w-px h-10 bg-gray-200" />
              <div className="text-center">
                <div className="text-2xl font-extrabold text-[#1e3a5f]">500+</div>
                <div className="text-xs text-gray-500 font-medium">Happy Clients</div>
              </div>
              <div className="w-px h-10 bg-gray-200" />
              <div className="text-center">
                <div className="text-2xl font-extrabold text-[#1e3a5f]">98%</div>
                <div className="text-xs text-gray-500 font-medium">Satisfaction Rate</div>
              </div>
            </div>
          </div>

          {/* Hero visual */}
          <div className="hidden md:flex justify-center items-center">
            <div className="relative">
              <div className="w-80 h-80 bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8e] rounded-3xl shadow-2xl flex items-center justify-center">
                <div className="grid grid-cols-2 gap-4 p-8">
                  {[
                    { label: "Revenue", value: "+32%", color: "text-[#4caf82]" },
                    { label: "Tax Savings", value: "$12k", color: "text-[#4caf82]" },
                    { label: "Compliance", value: "100%", color: "text-white" },
                    { label: "On Time", value: "Always", color: "text-white" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="bg-white/10 rounded-2xl p-4 text-center"
                    >
                      <div className={`text-xl font-extrabold ${item.color}`}>
                        {item.value}
                      </div>
                      <div className="text-white/60 text-xs mt-1">{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Floating cards */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-[#4caf82]/20 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-[#4caf82]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">Tax Filing</div>
                  <div className="text-xs text-green-600">Completed ✓</div>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-[#1e3a5f]/10 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-[#1e3a5f]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">Growth Plan</div>
                  <div className="text-xs text-[#1e3a5f]">Active ↗</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-[#1e3a5f]/5 text-[#1e3a5f] px-4 py-2 rounded-full text-sm font-semibold mb-4">
              What We Do
            </div>
            <h2 className="text-4xl font-extrabold text-[#1e3a5f] mb-4">
              Full-Service Accounting Solutions
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Everything your finances need — under one roof, handled by experts who care.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="group bg-white border border-gray-100 rounded-2xl p-7 hover:shadow-xl hover:shadow-[#1e3a5f]/10 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8e] rounded-2xl flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold text-[#1e3a5f] mb-3">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
                <div className="mt-5 flex items-center gap-1 text-[#4caf82] text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-24 bg-gradient-to-br from-[#1e3a5f] to-[#16304f] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-[#4caf82]" />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-white" />
        </div>

        <div className="max-w-6xl mx-auto px-6 relative">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Why Choose Us
            </div>
            <h2 className="text-4xl font-extrabold text-white mb-4">
              We Make Accounting Easy
            </h2>
            <p className="text-white/60 text-lg max-w-xl mx-auto">
              Based on what clients love most — we built our practice around what actually matters.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((item) => (
              <div
                key={item.title}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-7 border border-white/10 hover:bg-white/15 transition-colors"
              >
                <div className="w-12 h-12 bg-[#4caf82]/20 rounded-xl flex items-center justify-center text-[#4caf82] mb-4">
                  {item.icon}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-[#f8fafc]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-[#4caf82]/10 text-[#2e7d5a] px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Client Reviews
            </div>
            <h2 className="text-4xl font-extrabold text-[#1e3a5f] mb-4">
              What Our Clients Say
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Real words from real clients who trust us with their finances.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div
                key={review.name}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#f59e0b] text-[#f59e0b]" />
                  ))}
                </div>
                <p className="text-gray-700 text-base leading-relaxed mb-6 italic">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8e] rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {review.name[0]}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-sm">{review.name}</div>
                    <div className="text-gray-500 text-xs">{review.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Overall rating */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-3 bg-white rounded-2xl px-8 py-5 shadow-sm border border-gray-100">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-6 h-6 fill-[#f59e0b] text-[#f59e0b]" />
                ))}
              </div>
              <div className="text-2xl font-extrabold text-[#1e3a5f]">5.0</div>
              <div className="text-gray-500 text-sm">Average Rating · 200+ Reviews</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#4caf82] to-[#3a9e70] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-white" />
          <div className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full bg-white" />
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-5">
            Ready to simplify your finances?
          </h2>
          <p className="text-white/80 text-xl mb-10 max-w-xl mx-auto">
            Book a free consultation today. No obligations, no confusing jargon — just clarity.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 bg-white text-[#1e3a5f] px-9 py-4 rounded-xl font-extrabold text-lg hover:bg-gray-50 transition-all hover:shadow-xl hover:shadow-black/10"
          >
            Book Your Free Consultation
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <div className="relative">
            <div className="bg-gradient-to-br from-[#f0f4f9] to-[#e8f5ef] rounded-3xl p-10 relative">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "2008", label: "Founded" },
                  { value: "IRS", label: "Enrolled Agents" },
                  { value: "CPA", label: "Certified" },
                  { value: "#1", label: "Client Trust" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-white rounded-2xl p-5 text-center shadow-sm"
                  >
                    <div className="text-2xl font-extrabold text-[#1e3a5f]">{item.value}</div>
                    <div className="text-gray-500 text-xs mt-1">{item.label}</div>
                  </div>
                ))}
              </div>
              {/* Decoration */}
              <div className="absolute -top-3 -right-3 w-16 h-16 bg-[#4caf82] rounded-2xl flex items-center justify-center shadow-lg">
                <Shield className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#1e3a5f]/5 text-[#1e3a5f] px-4 py-2 rounded-full text-sm font-semibold mb-5">
              About Us
            </div>
            <h2 className="text-4xl font-extrabold text-[#1e3a5f] mb-6 leading-tight">
              A modern firm built on trust and clarity
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              We&apos;re a modern accounting firm focused on making finances simple, transparent, and stress-free for individuals and businesses of all sizes.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Since 2008, we&apos;ve helped hundreds of clients take control of their finances — from small business owners to independent professionals. Our approach is personal, our communication is clear, and our results speak for themselves.
            </p>
            <div className="space-y-3">
              {[
                "Licensed CPAs and Enrolled Agents on staff",
                "Serving clients locally and remotely across the US",
                "Dedicated account manager for every client",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#4caf82] mt-0.5 shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-[#f8fafc]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-[#1e3a5f]/5 text-[#1e3a5f] px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Get In Touch
            </div>
            <h2 className="text-4xl font-extrabold text-[#1e3a5f] mb-4">
              Let&apos;s Start the Conversation
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Reach out today for a free, no-obligation consultation. We&apos;d love to hear about your situation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <div className="space-y-6 mb-10">
                {[
                  {
                    icon: <Phone className="w-5 h-5" />,
                    label: "Phone",
                    value: "(646) 284-7240",
                    sub: "Mon–Fri, 9am–6pm",
                  },
                  {
                    icon: <Mail className="w-5 h-5" />,
                    label: "Email",
                    value: "hello@savvyaccounting.com",
                    sub: "We reply within 24 hours",
                  },
                  {
                    icon: <MapPin className="w-5 h-5" />,
                    label: "Office",
                    value: "900 Hylan Blvd, Floor 1",
                    sub: "Staten Island, NY 10305",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#1e3a5f] rounded-xl flex items-center justify-center text-[#4caf82] shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-0.5">
                        {item.label}
                      </div>
                      <div className="text-gray-900 font-semibold">{item.value}</div>
                      <div className="text-gray-500 text-sm">{item.sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-br from-[#1e3a5f] to-[#16304f] rounded-2xl p-8 text-white">
                <h3 className="text-xl font-bold mb-2">Free Consultation Includes:</h3>
                <div className="space-y-2 mt-4">
                  {[
                    "30-minute call with a senior accountant",
                    "Review of your current financial situation",
                    "Personalized recommendations",
                    "No commitment required",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-white/80 text-sm">
                      <CheckCircle className="w-4 h-4 text-[#4caf82] shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-8">
                  <div className="w-16 h-16 bg-[#4caf82]/10 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-[#4caf82]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1e3a5f] mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-gray-500">
                    Thank you for reaching out. We&apos;ll be in touch within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-xl font-bold text-[#1e3a5f] mb-6">
                    Book Your Free Consultation
                  </h3>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f] transition-colors"
                        placeholder="John Smith"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f] transition-colors"
                        placeholder="(555) 000-0000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f] transition-colors"
                      placeholder="john@company.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Service Needed
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f] transition-colors bg-white"
                    >
                      <option value="">Select a service...</option>
                      <option>Bookkeeping</option>
                      <option>Tax Preparation</option>
                      <option>Business Consulting</option>
                      <option>Payroll Services</option>
                      <option>Other / Not Sure</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Tell us about your situation
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={4}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f] transition-colors resize-none"
                      placeholder="Brief description of what you're looking for..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#1e3a5f] text-white py-4 rounded-xl font-bold text-base hover:bg-[#16304f] transition-all hover:shadow-lg hover:shadow-[#1e3a5f]/20 flex items-center justify-center gap-2"
                  >
                    Send My Request
                    <ArrowRight className="w-5 h-5" />
                  </button>

                  <p className="text-center text-xs text-gray-400">
                    We&apos;ll respond within 24 hours. No spam, ever.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1e3a5f] text-white py-14">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-[#4caf82]" />
                </div>
                <span className="text-xl font-bold">
                  Savvy<span className="text-[#4caf82]">.</span>
                </span>
              </div>
              <p className="text-white/60 text-sm leading-relaxed max-w-xs">
                Smart finances. Clear direction. Real growth. — We make accounting easy for everyone.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Services</h4>
              <ul className="space-y-2 text-white/60 text-sm">
                {["Bookkeeping", "Tax Preparation", "Business Consulting", "Payroll Services"].map(
                  (s) => (
                    <li key={s}>
                      <a href="#services" className="hover:text-[#4caf82] transition-colors">
                        {s}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-white/60 text-sm">
                {["About Us", "Reviews", "Why Choose Us", "Contact"].map((s) => (
                  <li key={s}>
                    <a
                      href={`#${s.toLowerCase().replace(" ", "-")}`}
                      className="hover:text-[#4caf82] transition-colors"
                    >
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              © 2024 Savvy Accounting. All rights reserved.
            </p>
            <div className="flex gap-6 text-white/40 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
