import Link from "next/link";
import { MapPin, Phone, Mail, ChevronRight, ArrowRight } from "lucide-react";

const footerLinks = {
  services: [
    { href: "/services/jersey-printing", label: "Jersey Printing" },
    { href: "/services/photobooth", label: "Photobooth Services" },
    { href: "/services/media-production", label: "Media Production" },
    { href: "/services/web-development", label: "Web Development" },
  ],
  company: [
    { href: "/about", label: "About Us" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/contact", label: "Contact Us" },
    { href: "/contact", label: "Request Quotation" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-white font-bold text-sm">HR</span>
              </div>
              <span className="text-xl font-bold tracking-tight">
                Hannenkam<span className="text-primary">Rise</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              A Malaysian creative and technology company providing professional
              printing, media production, photobooth experiences and digital
              solutions — one company, endless possibilities.
            </p>
            <div className="space-y-3">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-sm text-gray-400 hover:text-primary transition-colors group"
              >
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                <span>Kuala Lumpur, Malaysia</span>
              </a>
              <a
                href="tel:+60123456789"
                className="flex items-center gap-3 text-sm text-gray-400 hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4 flex-shrink-0 text-primary" />
                <span>+60 12-345 6789</span>
              </a>
              <a
                href="mailto:hello@hannenkamrise.com"
                className="flex items-center gap-3 text-sm text-gray-400 hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4 flex-shrink-0 text-primary" />
                <span>hello@hannenkamrise.com</span>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-5">
              Services
            </h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-primary transition-colors inline-flex items-center gap-1 group"
                  >
                    <ChevronRight className="w-3 h-3 text-primary opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-5">
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-primary transition-colors inline-flex items-center gap-1 group"
                  >
                    <ChevronRight className="w-3 h-3 text-primary opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-5">
              Get Started
            </h3>
            <p className="text-sm text-gray-400 mb-5 leading-relaxed">
              Ready to start your project? Reach out for a free consultation and
              quotation today.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-light transition-colors shadow-lg shadow-primary/25"
            >
              Request Quotation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Hannenkam Rise Ventures. All
            rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <Link href="/about" className="hover:text-primary transition-colors">About</Link>
            <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
            <span>Made in Malaysia 🇲🇾</span>
          </div>
        </div>
      </div>
    </footer>
  );
}