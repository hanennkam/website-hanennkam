"use client";

import ServiceHero from "@/components/ui/ServiceHero";
import { SectionHeader } from "@/components/ui/SectionWrapper";
import FadeIn from "@/components/ui/FadeIn";
import ContactForm from "@/components/ui/ContactForm";
import { Shirt, Palette, Shield, Truck, ChevronRight, Sparkles, Star } from "lucide-react";
import Link from "next/link";

const benefits = [
  "High-quality sublimation & screen printing",
  "Custom designs with professional consultation",
  "Durable, vibrant colors that last",
  "Available for teams, events & corporate uniforms",
];

const features = [
  {
    icon: Palette,
    title: "Full Customization",
    description: "Bring your own design or work with our designers. Choose from unlimited color combinations, patterns, and typography to create your perfect jersey.",
  },
  {
    icon: Shield,
    title: "Premium Materials",
    description: "We use only high-grade polyester and cotton blends for comfort, breathability, and long-lasting durability.",
  },
  {
    icon: Truck,
    title: "Nationwide Delivery",
    description: "We deliver anywhere in Peninsular Malaysia with tracked shipping. Free delivery for bulk orders above 50 pieces.",
  },
];

const portfolioItems = [
  { title: "University Orientation Jerseys", desc: "1,200 pieces — full sublimation", emoji: "👕" },
  { title: "Corporate Team Building Kits", desc: "300 sets — custom screen print", emoji: "🏢" },
  { title: "Club Sports FC Kits", desc: "90 sets — pro-cut sublimation", emoji: "⚽" },
  { title: "Charity Run Event Shirts", desc: "600 pieces — dri-fit", emoji: "🏃" },
];

const faqs = [
  { q: "What's the minimum order quantity?", a: "Minimum order is 15 pieces for sublimation and 30 pieces for screen printing. Contact us for smaller runs — we'll work something out." },
  { q: "How long does production take?", a: "Standard turnaround is 7-14 working days after design approval, depending on order volume and complexity." },
  { q: "Can I provide my own design?", a: "Absolutely! Upload your design file (AI, PSD, or high-res PNG) and we'll handle the rest. Free design consultation is included." },
];

export default function JerseyPrintingClient() {
  return (
    <>
      <ServiceHero
        icon={Shirt}
        title="Custom Jersey Printing"
        subtitle="Premium sublimation and screen printing for sports teams, student organizations, corporate uniforms, and event apparel — with professional design support."
        colorClass="bg-green-50 text-green-600"
        benefits={benefits}
      />

      {/* Features Grid */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="Why Our Jersey Printing Stands Out" subtitle="From design to delivery, every jersey is crafted with precision and care." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {features.map((f, i) => (
              <FadeIn key={f.title} delay={i * 0.12}>
                <div className="p-6 lg:p-8 bg-surface rounded-2xl border border-gray-100 card-hover h-full">
                  <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center mb-5">
                    <f.icon className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{f.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Gallery */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="Jersey Portfolio" subtitle="Browse our recent jersey printing projects across various sectors." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {portfolioItems.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <div className="card-hover rounded-2xl bg-white border border-gray-100 overflow-hidden">
                  <div className="aspect-square bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center">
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

      {/* FAQ */}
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

      {/* Contact CTA */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-gray-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-600/10 rounded-full blur-[120px]" />
        </div>
        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <SectionHeader title="Ready to Order Your Jerseys?" subtitle="Tell us about your project and receive a free quotation within 24 hours." dark />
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