"use client";

import ServiceHero from "@/components/ui/ServiceHero";
import { SectionHeader } from "@/components/ui/SectionWrapper";
import FadeIn from "@/components/ui/FadeIn";
import ContactForm from "@/components/ui/ContactForm";
import { Globe, Smartphone, Search, Layers, Layout } from "lucide-react";

const benefits = [
  "Custom website & web application development",
  "Fast, SEO-optimised, mobile-responsive design",
  "Content Management System (CMS) integration",
  "Ongoing maintenance & support packages",
];

const features = [
  {
    icon: Layout,
    title: "Custom Design",
    description: "Bespoke website designs tailored to your brand identity — no cookie-cutter templates. Every pixel is intentional.",
  },
  {
    icon: Smartphone,
    title: "Fully Responsive",
    description: "Your site will look and perform flawlessly on desktops, tablets, and phones. Mobile-first approach as standard.",
  },
  {
    icon: Search,
    title: "SEO Optimised",
    description: "On-page SEO best practices built in from day one: semantic HTML, meta tags, structured data, and fast performance scores.",
  },
];

const portfolioItems = [
  { title: "Government Agency Portal", desc: "Next.js · CMS · Multilingual", emoji: "🏛️" },
  { title: "SME Corporate Website", desc: "Modern · 5 pages · Blog", emoji: "💼" },
  { title: "Event Registration System", desc: "Full-stack · Dashboard", emoji: "📋" },
  { title: "Student Org Hub", desc: "Community platform", emoji: "🎓" },
];

const faqs = [
  { q: "How long does it take to build a website?", a: "A standard 5-page corporate website typically takes 2-4 weeks. More complex projects with CMS or custom functionality take 4-8 weeks." },
  { q: "Do you provide hosting and domain?", a: "We can guide you through domain registration and recommend reliable hosting solutions. We also offer managed hosting and maintenance packages." },
  { q: "Can I update content myself?", a: "Absolutely! For CMS-enabled sites, we provide training and documentation so your team can manage content independently." },
];

export default function WebDevelopmentClient() {
  return (
    <>
      <ServiceHero
        icon={Globe}
        title="Website Development"
        subtitle="Custom digital solutions for businesses, organizations, and government agencies — built with modern technology, designed for performance and conversion."
        colorClass="bg-orange-50 text-orange-600"
        benefits={benefits}
      />

      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="Modern Web Excellence" subtitle="We combine technical expertise with design thinking to build digital experiences that drive results." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {features.map((f, i) => (
              <FadeIn key={f.title} delay={i * 0.12}>
                <div className="p-6 lg:p-8 bg-surface rounded-2xl border border-gray-100 card-hover h-full">
                  <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center mb-5">
                    <f.icon className="w-6 h-6 text-orange-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{f.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="Web Development Portfolio" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {portfolioItems.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <div className="card-hover rounded-2xl bg-white border border-gray-100 overflow-hidden">
                  <div className="aspect-square bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center">
                    <span className="text-5xl">{item.emoji}</span>
                  </div>
                  <div className="p-5">
                    <h4 className="text-sm font-semibold text-gray-900 mb-1">{item.title}</h4>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <SectionHeader title="Frequently Asked Questions" />
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="p-6 bg-surface rounded-2xl border border-gray-100">
                  <h4 className="text-base font-semibold text-gray-900 mb-2">{faq.q}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-gray-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[120px]" />
        </div>
        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <SectionHeader title="Let's Build Your Website" subtitle="Share your project requirements and we'll provide a detailed scope, timeline, and quotation." dark />
            </div>
            <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-2xl">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}