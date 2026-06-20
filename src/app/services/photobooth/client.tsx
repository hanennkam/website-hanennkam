"use client";

import ServiceHero from "@/components/ui/ServiceHero";
import { SectionHeader } from "@/components/ui/SectionWrapper";
import FadeIn from "@/components/ui/FadeIn";
import ContactForm from "@/components/ui/ContactForm";
import { Camera, Zap, Share2, Users, Monitor } from "lucide-react";

const benefits = [
  "Instant high-quality prints on-site",
  "Custom photo templates & branding",
  "Digital sharing & social media integration",
  "Professional crew included with every booking",
];

const features = [
  {
    icon: Zap,
    title: "Instant Prints",
    description: "Guests receive premium 4R prints within seconds. Our dye-sublimation printers deliver lab-quality photos that last a lifetime.",
  },
  {
    icon: Share2,
    title: "Digital Gallery",
    description: "Every photo is automatically uploaded to a private online gallery after the event for easy download and sharing.",
  },
  {
    icon: Users,
    title: "Friendly Crew",
    description: "Our trained crew handles everything — setup, guest guidance, prop management, and troubleshooting — so you can enjoy your event.",
  },
];

const portfolioItems = [
  { title: "Annual Gala Dinner 2024", desc: "360° booth · 300 guests", emoji: "✨" },
  { title: "University Convo Festival", desc: "Open booth · 500+ guests", emoji: "🎓" },
  { title: "Corporate Family Day", desc: "Magic mirror · 200 guests", emoji: "👨‍👩‍👧‍👦" },
  { title: "Product Launch Event", desc: "Glambot style · 150 guests", emoji: "🚀" },
];

const faqs = [
  { q: "How much space does the photobooth need?", a: "A 10ft x 10ft area is ideal for a standard booth setup. We'll work with your venue layout during the briefing." },
  { q: "Can we customize the photo template?", a: "Yes! All packages include custom template design with your event branding, logos, and color preferences." },
  { q: "How early does the setup crew arrive?", a: "We arrive 90 minutes before the event starts for setup and testing to ensure everything runs smoothly." },
];

export default function PhotoboothClient() {
  return (
    <>
      <ServiceHero
        icon={Camera}
        title="Photobooth Services"
        subtitle="Interactive, premium photobooth experiences that elevate any event — from corporate dinners and product launches to university festivals and weddings."
        colorClass="bg-blue-50 text-blue-600"
        benefits={benefits}
      />

      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="An Experience Guests Love" subtitle="More than just photos — we create shareable moments that amplify your event's impact." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {features.map((f, i) => (
              <FadeIn key={f.title} delay={i * 0.12}>
                <div className="p-6 lg:p-8 bg-surface rounded-2xl border border-gray-100 card-hover h-full">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-5">
                    <f.icon className="w-6 h-6 text-blue-600" />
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
          <SectionHeader title="Photobooth Portfolio" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {portfolioItems.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <div className="card-hover rounded-2xl bg-white border border-gray-100 overflow-hidden">
                  <div className="aspect-square bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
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
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]" />
        </div>
        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <SectionHeader title="Book Your Photobooth" subtitle="Fill in your event details and we'll get back to you with a tailored quote." dark />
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