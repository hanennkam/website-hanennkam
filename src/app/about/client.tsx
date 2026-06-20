"use client";

import { Target, Eye, Heart, Users, ArrowRight, CheckCircle } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionWrapper";
import Link from "next/link";

const values = [
  {
    icon: Target,
    title: "Quality Excellence",
    desc: "We never compromise on quality. Every product, every photo, every line of code meets our high standards before it reaches you.",
  },
  {
    icon: Users,
    title: "Client-First Approach",
    desc: "Your goals are our goals. We listen, understand, and tailor our solutions to deliver exactly what you need — on time and within budget.",
  },
  {
    icon: Heart,
    title: "Passion & Creativity",
    desc: "We love what we do, and it shows in our work. Creative energy drives every project, from jersey designs to website layouts.",
  },
  {
    icon: Eye,
    title: "Attention to Detail",
    desc: "The small things matter. We obsess over details — colour accuracy, print alignment, pixel perfection — so you don't have to.",
  },
];

const clientTypes = [
  "Universities & Colleges",
  "Student Organizations",
  "SMEs & Startups",
  "Government Agencies",
  "Event Organizers",
  "Corporate Clients",
];

export default function AboutClient() {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 lg:pt-36 pb-16 lg:pb-20 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2" />
        </div>
        <div className="relative max-w-3xl mx-auto text-center">
          <FadeIn>
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-xs font-semibold rounded-full tracking-wider mb-6">
              ABOUT US
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              About Hannenkam{" "}
              <span className="text-primary">Rise Ventures</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
              A Malaysian creative and technology company delivering professional
              printing, media production, photobooth experiences, and digital
              solutions — all under one trusted roof.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-2">
                <div className="sticky top-24">
                  <span className="text-primary text-sm font-semibold tracking-wider">
                    OUR STORY
                  </span>
                  <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-3 mb-4 leading-tight">
                    One Company, Endless Possibilities
                  </h2>
                  <p className="text-gray-500 text-sm">
                    From a small printing service to a full-service creative and technology partner.
                  </p>
                </div>
              </div>
              <div className="lg:col-span-3 space-y-5 text-gray-600 leading-relaxed">
                <p>
                  Hannenkam Rise Ventures was founded with a simple belief: that
                  businesses, organizations, and event organizers in Malaysia
                  deserve a reliable, professional partner for all their
                  creative and technical needs — without having to juggle
                  multiple vendors.
                </p>
                <p>
                  What started as a small printing service has grown into a
                  full-service creative and technology company. Today, we serve
                  universities, student organizations, SMEs, government
                  agencies, event organizers, and corporate clients across
                  Malaysia.
                </p>
                <p>
                  Our four core divisions — Jersey Printing, Photobooth
                  Services, Media Production, and Web Development — work
                  together seamlessly. When you work with us, you get a single
                  point of contact, consistent quality, and the peace of mind
                  that comes from knowing your project is in good hands.
                </p>
                <p>
                  We are not just service providers. We are your creative
                  partners, invested in making your event, your brand, and your
                  vision a success.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  {["Malaysian-owned", "5+ years experience", "4 service divisions", "100+ projects"].map((badge) => (
                    <span key={badge} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 text-xs font-semibold rounded-lg">
                      <CheckCircle className="w-3.5 h-3.5" />
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Our Values"
            subtitle="The principles that guide everything we do."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {values.map((value, i) => (
              <FadeIn key={value.title} delay={i * 0.1}>
                <div className="p-6 lg:p-8 bg-white rounded-2xl border border-gray-100 card-hover h-full text-center">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {value.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeader
            title="Who We Serve"
            subtitle="We work with a diverse range of clients across Malaysia."
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
            {clientTypes.map((item, i) => (
              <FadeIn key={item} delay={i * 0.06}>
                <div className="p-5 bg-surface rounded-2xl border border-gray-100 text-sm font-semibold text-gray-700 card-hover">
                  {item}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
        </div>
        <div className="relative max-w-3xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Ready to Work Together?
            </h2>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto">
              Let us discuss how we can help with your next project. Our team is
              ready to provide a custom quotation.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-white text-base font-semibold rounded-xl hover:bg-primary-light transition-colors shadow-lg shadow-primary/25"
            >
              Get in Touch
              <ArrowRight className="w-5 h-5" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}