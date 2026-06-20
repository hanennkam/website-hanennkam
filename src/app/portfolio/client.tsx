"use client";

import { useState } from "react";
import { Shirt, Camera, Video, Globe, Briefcase, Filter } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionWrapper";

const categories = [
  { id: "all", label: "All Projects" },
  { id: "jersey-printing", label: "Jersey Printing" },
  { id: "photobooth", label: "Photobooth" },
  { id: "photography", label: "Photography" },
  { id: "videography", label: "Videography" },
  { id: "web-development", label: "Web Development" },
];

const allProjects = [
  {
    id: 1,
    title: "University Sports Carnival Jerseys",
    category: "jersey-printing",
    desc: "500 full sublimation jerseys for a university sports event with custom numbering and sponsor logos.",
    icon: Shirt,
    color: "from-green-50 to-green-100",
    iconColor: "text-green-600",
    bgIcon: "bg-green-50",
    client: "Public University Malaysia",
    stats: "500 pcs",
  },
  {
    id: 2,
    title: "Corporate Gala Dinner Photobooth",
    category: "photobooth",
    desc: "360-degree photobooth with branded backdrop for an annual corporate gala dinner with 800 guests.",
    icon: Camera,
    color: "from-blue-50 to-blue-100",
    iconColor: "text-blue-600",
    bgIcon: "bg-blue-50",
    client: "Multinational Corporation",
    stats: "800 guests",
  },
  {
    id: 3,
    title: "Product Launch Campaign",
    category: "photography",
    desc: "Full product photography and lifestyle shoot for a new product line launch by a Malaysian F&B brand.",
    icon: Camera,
    color: "from-purple-50 to-purple-100",
    iconColor: "text-purple-600",
    bgIcon: "bg-purple-50",
    client: "F&B Company",
    stats: "3-day shoot",
  },
  {
    id: 4,
    title: "National Conference Highlights",
    category: "videography",
    desc: "Multi-camera conference coverage with same-day highlight reel for a 2-day national education conference.",
    icon: Video,
    color: "from-purple-50 to-purple-100",
    iconColor: "text-purple-600",
    bgIcon: "bg-purple-50",
    client: "Government Agency",
    stats: "2-day event",
  },
  {
    id: 5,
    title: "SME Corporate Website",
    category: "web-development",
    desc: "Complete corporate website redesign with CMS, SEO optimization, and contact forms for lead generation.",
    icon: Globe,
    color: "from-orange-50 to-orange-100",
    iconColor: "text-orange-600",
    bgIcon: "bg-orange-50",
    client: "Manufacturing SME",
    stats: "5 pages",
  },
  {
    id: 6,
    title: "Student Club Uniforms",
    category: "jersey-printing",
    desc: "Screen-printed polo shirts and custom hoodies for a student organization with multiple colour variations.",
    icon: Shirt,
    color: "from-green-50 to-green-100",
    iconColor: "text-green-600",
    bgIcon: "bg-green-50",
    client: "Private University",
    stats: "200 pcs",
  },
  {
    id: 7,
    title: "Wedding Reception Photobooth",
    category: "photobooth",
    desc: "Classic photobooth with floral backdrop, premium props, and instant photo strips for a wedding reception.",
    icon: Camera,
    color: "from-blue-50 to-blue-100",
    iconColor: "text-blue-600",
    bgIcon: "bg-blue-50",
    client: "Private Client",
    stats: "200 guests",
  },
  {
    id: 8,
    title: "Government Event Coverage",
    category: "photography",
    desc: "Official event photography for a ministerial-level ceremony with strict protocol requirements.",
    icon: Camera,
    color: "from-purple-50 to-purple-100",
    iconColor: "text-purple-600",
    bgIcon: "bg-purple-50",
    client: "Federal Ministry",
    stats: "1-day event",
  },
  {
    id: 9,
    title: "Event Registration Portal",
    category: "web-development",
    desc: "Custom registration and ticketing portal for a national youth entrepreneurship summit.",
    icon: Globe,
    color: "from-orange-50 to-orange-100",
    iconColor: "text-orange-600",
    bgIcon: "bg-orange-50",
    client: "NGO Malaysia",
    stats: "Full-stack",
  },
];

export default function PortfolioClient() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered =
    activeFilter === "all"
      ? allProjects
      : allProjects.filter((p) => p.category === activeFilter);

  const activeLabel =
    categories.find((c) => c.id === activeFilter)?.label || "All Projects";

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
              OUR PORTFOLIO
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Our <span className="text-primary">Work</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
              Explore our projects across jersey printing, photobooth, media production, and web development. Every project is a story of quality, creativity, and client satisfaction.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Filters */}
      <section className="pb-12 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                    activeFilter === cat.id
                      ? "bg-gray-900 text-white shadow-lg shadow-gray-900/20 scale-105"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <p className="text-center text-sm text-gray-400 mt-4">
              Showing{" "}
              <span className="font-semibold text-gray-700">
                {filtered.length}
              </span>{" "}
              project{filtered.length !== 1 ? "s" : ""} in{" "}
              <span className="font-semibold text-gray-700">{activeLabel}</span>
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filtered.map((project, i) => {
                const Icon = project.icon;
                return (
                  <FadeIn key={project.id} delay={i * 0.05}>
                    <div className="group rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-gray-900/5 transition-all duration-300 hover:-translate-y-1 bg-white">
                      <div
                        className={`aspect-video bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}
                      >
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                        <div className={`w-16 h-16 rounded-2xl ${project.bgIcon} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className={`w-8 h-8 ${project.iconColor}`} />
                        </div>
                        <div className="absolute top-4 right-4 px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-xs font-semibold text-gray-700 shadow-sm">
                          {project.stats}
                        </div>
                      </div>
                      <div className="p-5 lg:p-6">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full capitalize">
                            {project.category.replace("-", " ")}
                          </span>
                          <span className="text-xs text-gray-400">
                            • {project.client}
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-sm text-gray-500 leading-relaxed">
                          {project.desc}
                        </p>
                      </div>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20">
              <Briefcase className="w-16 h-16 text-gray-200 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">
                No projects found in this category yet.
              </p>
              <p className="text-sm text-gray-300 mt-1">
                Check back soon or browse another category.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}