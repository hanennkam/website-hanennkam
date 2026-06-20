"use client";

import ServiceHero from "@/components/ui/ServiceHero";
import { SectionHeader } from "@/components/ui/SectionWrapper";
import FadeIn from "@/components/ui/FadeIn";
import ContactForm from "@/components/ui/ContactForm";
import { Video, Camera, Clapperboard, Film, Sliders } from "lucide-react";

const benefits = [
  "Professional photography & videography",
  "Corporate profiles & event coverage",
  "Product shoots & creative campaigns",
  "Edited deliverables with revisions",
];

const features = [
  {
    icon: Camera,
    title: "Event Coverage",
    description: "Full photography and videography coverage for conferences, galas, product launches, and corporate events with same-day highlight reels.",
  },
  {
    icon: Clapperboard,
    title: "Corporate Profiles",
    description: "Brand storytelling videos, company profile documentaries, executive interviews, and recruitment content that connects with your audience.",
  },
  {
    icon: Film,
    title: "Post-Production",
    description: "Professional color grading, audio mastering, motion graphics, and editing with unlimited revision rounds until you're completely satisfied.",
  },
];

const portfolioItems = [
  { title: "Tech Summit Keynote", desc: "Full day · Highlight reel", emoji: "🎤" },
  { title: "Luxury Brand Lookbook", desc: "Product photography", emoji: "📸" },
  { title: "SME Corporate Profile", desc: "3-min brand story", emoji: "🏢" },
  { title: "Gala Dinner Coverage", desc: "Photo + video package", emoji: "🥂" },
];

const faqs = [
  { q: "How long until we receive deliverables?", a: "Highlight reels are delivered within 48 hours. Full edited galleries and videos typically take 5-10 working days." },
  { q: "Do you travel outside KL?", a: "Yes! We cover all major Malaysian cities. Travel and accommodation for outstation shoots are discussed during quotation." },
  { q: "Can we have raw footage?", a: "Raw footage is available as an add-on. Standard packages include fully edited, color-graded final deliverables." },
];

export default function MediaProductionClient() {
  return (
    <>
      <ServiceHero
        icon={Video}
        title="Photography & Videography"
        subtitle="Professional media production services for events, corporate profiles, product shoots, and creative campaigns — capturing your story with technical excellence."
        colorClass="bg-purple-50 text-purple-600"
        benefits={benefits}
      />

      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="Media Production Excellence" subtitle="From concept to final cut, we handle every stage of production with professional-grade equipment and expertise." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {features.map((f, i) => (
              <FadeIn key={f.title} delay={i * 0.12}>
                <div className="p-6 lg:p-8 bg-surface rounded-2xl border border-gray-100 card-hover h-full">
                  <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center mb-5">
                    <f.icon className="w-6 h-6 text-purple-600" />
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
          <SectionHeader title="Production Portfolio" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {portfolioItems.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <div className="card-hover rounded-2xl bg-white border border-gray-100 overflow-hidden">
                  <div className="aspect-square bg-gradient-to-br from-purple-50 to-purple-100 flex items-center justify-center">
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
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px]" />
        </div>
        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <SectionHeader title="Start Your Media Project" subtitle="Tell us about your vision and we'll craft a production package that fits your goals." dark />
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