"use client";

import { Building2, GraduationCap, Briefcase, Landmark } from "lucide-react";
import { motion } from "framer-motion";

const trustedBy = [
  { icon: GraduationCap, label: "Universities" },
  { icon: Building2, label: "SMEs" },
  { icon: Landmark, label: "Government Agencies" },
  { icon: Briefcase, label: "Corporate Clients" },
  { icon: GraduationCap, label: "Student Organizations" },
  { icon: Building2, label: "Event Organizers" },
  { icon: Landmark, label: "NGOs" },
  { icon: Briefcase, label: "Startups" },
];

export default function TrustBadges() {
  return (
    <section className="py-12 bg-gray-50 overflow-hidden border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wider mb-6"
        >
          Trusted by Leading Organizations
        </motion.p>
        <div className="relative">
          <div className="flex gap-12 animate-marquee whitespace-nowrap">
            {[...trustedBy, ...trustedBy].map((item, i) => (
              <div
                key={i}
                className="inline-flex items-center gap-2.5 text-gray-500"
              >
                <item.icon className="w-5 h-5 text-gray-400" />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            ))}
          </div>
          <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-gray-50 to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-gray-50 to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
}