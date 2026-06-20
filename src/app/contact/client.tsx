"use client";

import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ArrowRight,
  Send,
} from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionWrapper";
import ContactForm from "@/components/ui/ContactForm";
import Link from "next/link";

const contactDetails = [
  {
    icon: Phone,
    label: "Phone",
    value: "+60 12-345 6789",
    href: "tel:+60123456789",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@hannenkamrise.com",
    href: "mailto:hello@hannenkamrise.com",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "Kuala Lumpur, Malaysia",
    href: null,
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: "Mon - Fri: 9:00 AM - 6:00 PM",
    href: null,
    color: "bg-primary/10 text-primary",
  },
];

export default function ContactClient() {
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
              GET IN TOUCH
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Contact <span className="text-primary">Us</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
              Have a project in mind? Need a quotation? We'd love to hear from
              you. Fill in the form below or reach us through any of the channels
              listed.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Main Content: Form + Contact Details */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <FadeIn>
                <div className="p-6 lg:p-8 bg-white rounded-2xl border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Send className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">
                        Request a Quotation
                      </h2>
                      <p className="text-xs text-gray-500">
                        We typically respond within 24 hours.
                      </p>
                    </div>
                  </div>
                  <ContactForm />
                </div>
              </FadeIn>
            </div>

            {/* Contact Details Sidebar */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Contact Information
              </h3>
              {contactDetails.map((detail, i) => (
                <FadeIn key={detail.label} delay={i * 0.08}>
                  {detail.href ? (
                    <Link
                      href={detail.href}
                      target={
                        detail.href.startsWith("http") ? "_blank" : undefined
                      }
                      className="p-4 bg-white rounded-xl border border-gray-100 flex items-start gap-4 card-hover"
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${detail.color}`}
                      >
                        <detail.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-400 mb-0.5">
                          {detail.label}
                        </p>
                        <p className="text-sm font-semibold text-gray-900">
                          {detail.value}
                        </p>
                      </div>
                    </Link>
                  ) : (
                    <div className="p-4 bg-white rounded-xl border border-gray-100 flex items-start gap-4">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${detail.color}`}
                      >
                        <detail.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-400 mb-0.5">
                          {detail.label}
                        </p>
                        <p className="text-sm font-semibold text-gray-900">
                          {detail.value}
                        </p>
                      </div>
                    </div>
                  )}
                </FadeIn>
              ))}

              {/* WhatsApp CTA */}
              <FadeIn delay={0.35}>
                <Link
                  href="https://wa.me/60123456789"
                  target="_blank"
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-green-500 text-white text-sm font-semibold rounded-xl hover:bg-green-600 transition-all shadow-lg shadow-green-500/25 hover:shadow-green-500/40 hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Us Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </FadeIn>

              {/* Trust badge */}
              <FadeIn delay={0.4}>
                <div className="p-4 bg-white rounded-xl border border-gray-100 text-center">
                  <p className="text-xs text-gray-400 mb-2">✨ Trusted by</p>
                  <div className="flex justify-center gap-2 flex-wrap">
                    {["Universities", "SMEs", "Govt Agencies", "Corporates"].map(
                      (t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 bg-primary/5 text-primary text-xs font-medium rounded-lg"
                        >
                          {t}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}