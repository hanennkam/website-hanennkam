"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Shirt,
  Camera,
  Video,
  Globe,
  CheckCircle,
  Clock,
  ShieldCheck,
  Users,
  ArrowRight,
  Star,
  ChevronRight,
  Zap,
  TrendingUp,
  ThumbsUp,
  Headphones,
  Sparkles,
} from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionWrapper";
import StatsCounter from "@/components/ui/StatsCounter";
import TrustBadges from "@/components/ui/TrustBadges";

const services = [
  {
    icon: Shirt,
    title: "Custom Jersey Printing",
    description:
      "Premium sublimation and screen printing for sports teams, corporate uniforms, and event apparel with vibrant, long-lasting results.",
    href: "/services/jersey-printing",
    color: "bg-green-50 text-green-600",
    stat: "1,500+ jerseys printed",
  },
  {
    icon: Camera,
    title: "Photobooth Services",
    description:
      "Interactive photobooth experiences for corporate events, weddings, and parties with instant prints and digital sharing.",
    href: "/services/photobooth",
    color: "bg-blue-50 text-blue-600",
    stat: "200+ events covered",
  },
  {
    icon: Video,
    title: "Media Production",
    description:
      "Professional photography and videography for events, corporate profiles, product shoots, and creative campaigns.",
    href: "/services/media-production",
    color: "bg-purple-50 text-purple-600",
    stat: "300+ projects delivered",
  },
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Custom websites and digital solutions for businesses, organizations, and government agencies — built with modern technology.",
    href: "/services/web-development",
    color: "bg-orange-50 text-orange-600",
    stat: "50+ sites launched",
  },
];

const portfolioItems = [
  {
    image: "/images/portfolio-1.jpg",
    title: "University Sports Carnival Jerseys",
    category: "Jersey Printing",
    description: "Full sublimation jerseys for 500+ participants",
    emoji: "👕",
  },
  {
    image: "/images/portfolio-2.jpg",
    title: "Corporate Gala Dinner Photobooth",
    category: "Photobooth",
    description: "360-degree photobooth for 300 guests",
    emoji: "📸",
  },
  {
    image: "/images/portfolio-3.jpg",
    title: "Product Launch Event Coverage",
    category: "Photography & Videography",
    description: "Full event coverage with highlight reel",
    emoji: "🎬",
  },
  {
    image: "/images/portfolio-4.jpg",
    title: "Government Agency Website",
    category: "Web Development",
    description: "Responsive portal with CMS integration",
    emoji: "💻",
  },
  {
    image: "/images/portfolio-5.jpg",
    title: "Annual Conference Photobooth",
    category: "Photobooth",
    description: "Premium booth setup for 2-day conference",
    emoji: "🎯",
  },
  {
    image: "/images/portfolio-6.jpg",
    title: "SME Corporate Profile Video",
    category: "Photography & Videography",
    description: "Brand storytelling video production",
    emoji: "🎥",
  },
];

const whyChooseUs = [
  {
    icon: Zap,
    title: "Fast Response",
    description:
      "Quotations within 24 hours. We believe in respecting your time with prompt communication.",
    highlight: "Average 4-hour response",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description:
      "Every project undergoes rigorous multi-point quality checks before delivery to ensure premium output.",
    highlight: "99.8% client satisfaction",
  },
  {
    icon: TrendingUp,
    title: "Competitive Pricing",
    description:
      "Premium quality at fair, transparent prices — because great work shouldn't break budgets.",
    highlight: "Transparent quotations",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "A dedicated project manager oversees your project end-to-end, ensuring seamless delivery.",
    highlight: "Single point of contact",
  },
];

const testimonials = [
  {
    name: "Ahmad Faisal",
    role: "Student Council President, Universiti Malaya",
    content:
      "Hannenkam Rise delivered our orientation jerseys on time with exceptional quality. The design consultation was thorough and the team accommodated our last-minute changes without hesitation.",
    rating: 5,
    metric: "1,200 Jerseys",
  },
  {
    name: "Sarah Lim",
    role: "Event Manager, TechCorp Malaysia",
    content:
      "Their photobooth service was the absolute highlight of our annual dinner. Professional setup, friendly crew, and excellent photo quality. We've already booked them for our next event.",
    rating: 5,
    metric: "3 Events Booked",
  },
  {
    name: "Dr. Ravi Chandran",
    role: "Director, SME Hub Kuala Lumpur",
    content:
      "They built our organization's website from scratch with clean design, fast loading speeds, and an intuitive CMS. Exactly what we needed for our digital transformation.",
    rating: 5,
    metric: "Full Website Delivered",
  },
];

const faqs = [
  {
    q: "What is your typical turnaround time?",
    a: "Turnaround time varies by project type. Jersey printing typically takes 7-14 days, photobooth bookings require 3 days notice, and web development projects range from 2-8 weeks. We always provide clear timelines upfront.",
  },
  {
    q: "Do you handle events outside Kuala Lumpur?",
    a: "Yes! We serve clients across Peninsular Malaysia, including Selangor, Penang, Johor, and beyond. Travel arrangements are discussed during the quotation stage.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ─── Hero Section ─── */}
      <section className="relative min-h-screen flex items-center bg-gray-950 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950" />
          <div className="absolute -top-60 -right-60 w-[700px] h-[700px] bg-primary/10 rounded-full blur-[120px]" />
          <div className="absolute -bottom-60 -left-60 w-[700px] h-[700px] bg-primary/5 rounded-full blur-[120px]" />
          <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />
          {/* Grid pattern overlay */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 lg:pt-36 pb-24 lg:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-primary/20 text-primary border border-primary/30 mb-6">
                  <Sparkles className="w-3.5 h-3.5" />
                  Malaysia's Trusted Creative Partner
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08] mb-6 text-balance"
              >
                Creative Solutions for{" "}
                <span className="gradient-text">Businesses, Organizations</span>{" "}
                & Events
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
                className="text-base lg:text-lg text-gray-400 leading-relaxed mb-9 max-w-xl"
              >
                Professional printing, media production, photobooth experiences and
                digital solutions — one trusted Malaysian company, endless
                possibilities.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                className="flex flex-col sm:flex-row gap-3.5 mb-10"
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-primary text-white text-base font-semibold rounded-xl hover:bg-primary-light transition-all duration-300 shadow-lg shadow-primary/40 hover:shadow-primary/60 hover:-translate-y-0.5"
                >
                  Request a Quotation
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/10 text-white text-base font-semibold rounded-xl border border-white/20 hover:bg-white/20 hover:border-white/30 transition-all duration-300 backdrop-blur-sm"
                >
                  View Portfolio
                </Link>
              </motion.div>

              {/* Social proof strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-gray-400"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  <span>250+ clients served</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  <span>5+ years experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <ThumbsUp className="w-4 h-4 text-primary" />
                  <span>99.8% satisfaction</span>
                </div>
              </motion.div>
            </div>

            {/* Hero visual card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 flex flex-col items-center justify-center overflow-hidden shadow-2xl">
                  <div className="text-6xl mb-4">🚀</div>
                  <p className="text-white/80 text-lg font-semibold">
                    Hannenkam Rise Ventures
                  </p>
                  <p className="text-gray-500 text-sm mt-1">
                    Creative Solutions. One Company.
                  </p>
                </div>
                {/* Floating stat card */}
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl border border-gray-100">
                  <p className="text-2xl font-bold text-gray-900">250+</p>
                  <p className="text-xs text-gray-500">Projects Completed</p>
                </div>
                <div className="absolute -top-4 -right-4 bg-primary rounded-2xl p-4 shadow-xl shadow-primary/30">
                  <p className="text-2xl font-bold text-white">5⭐</p>
                  <p className="text-xs text-white/80">Client Rating</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-gray-500 uppercase tracking-wider">
            Scroll
          </span>
          <div className="w-5 h-8 rounded-full border border-gray-700 flex justify-center p-1">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-primary"
            />
          </div>
        </motion.div>
      </section>

      {/* ─── Trust Bar (Marquee) ─── */}
      <TrustBadges />

      {/* ─── Stats Counter ─── */}
      <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-8">
            <StatsCounter value={250} suffix="+" label="Projects Completed" />
            <StatsCounter value={200} suffix="+" label="Happy Clients" />
            <StatsCounter value={5} suffix="" label="Years Experience" />
            <StatsCounter value={99.8} suffix="%" label="Satisfaction Rate" />
          </div>
        </div>
      </section>

      {/* ─── Services Overview ─── */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Our Services"
            subtitle="End-to-end creative and technology solutions tailored for ambitious organizations."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <FadeIn key={service.title} delay={index * 0.1}>
                <Link
                  href={service.href}
                  className="group card-hover block p-6 lg:p-8 rounded-2xl border border-gray-100 bg-white relative overflow-hidden"
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${service.color} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <service.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-5">
                    {service.description}
                  </p>
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                    {service.stat}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-primary mt-4">
                    Learn more
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Featured Projects ─── */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 lg:mb-16">
            <SectionHeader
              title="Featured Projects"
              subtitle="Explore our best work across every service division."
              centered={false}
            />
            <Link
              href="/portfolio"
              className="hidden lg:inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors mb-6"
            >
              View All Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {portfolioItems.map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.08}>
                <div className="group card-hover rounded-2xl bg-white border border-gray-100 overflow-hidden">
                  <div className="aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative overflow-hidden">
                    <span className="text-5xl group-hover:scale-110 transition-transform duration-500">
                      {item.emoji}
                    </span>
                    <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                      {item.category}
                    </span>
                    <h3 className="text-base font-semibold text-gray-900 mt-1.5 mb-1 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500">{item.description}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <div className="text-center mt-10 lg:hidden">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-700 text-sm font-semibold rounded-xl border border-gray-200 hover:border-primary hover:text-primary transition-colors"
            >
              View All Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Why Choose Us ─── */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-gray-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px]" />
        </div>
        <div className="relative max-w-7xl mx-auto">
          <SectionHeader
            title="Why Top Organizations Choose Us"
            subtitle="We pair technical expertise with exceptional service — here's what sets us apart."
            dark
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {whyChooseUs.map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.12}>
                <div className="p-6 lg:p-7 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300 h-full flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-5">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed flex-1 mb-4">
                    {item.description}
                  </p>
                  <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full w-fit">
                    {item.highlight}
                  </span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="What Our Clients Say"
            subtitle="Don't just take our word for it — here's what real clients have experienced working with us."
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <FadeIn key={testimonial.name} delay={index * 0.12}>
                <div className="p-6 lg:p-8 bg-surface rounded-2xl border border-gray-100 h-full flex flex-col card-hover">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex gap-0.5">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                      {testimonial.metric}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed flex-1 mb-5">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-5 border-t border-gray-100">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="text-sm font-bold text-primary">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Quick FAQ ─── */}
      <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-3xl mx-auto">
          <SectionHeader title="Frequently Asked Questions" />
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="p-6 bg-white rounded-2xl border border-gray-100">
                  <h4 className="text-base font-semibold text-gray-900 mb-2">
                    {faq.q}
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Final CTA ─── */}
      <section className="relative py-24 lg:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gray-950">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px]" />
        </div>
        <div className="relative max-w-3xl mx-auto text-center">
          <FadeIn>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-primary/20 text-primary border border-primary/30 mb-5">
              <Zap className="w-3.5 h-3.5" />
              Free Consultation & Quotation
            </span>
            <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-white mb-4 text-balance">
              Ready to Bring Your Project to Life?
            </h2>
            <p className="text-gray-400 text-lg mb-9 max-w-xl mx-auto">
              Reach out today for a free, no-obligation consultation. Let's
              discuss your vision and how we can help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white text-base font-semibold rounded-xl hover:bg-primary-light transition-all duration-300 shadow-xl shadow-primary/40 hover:shadow-primary/60 hover:-translate-y-0.5"
              >
                Get Your Free Quote
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="https://wa.me/60123456789"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white text-base font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
              >
                WhatsApp Us Directly
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}