"use client";

import { useState } from "react";
import { Send } from "lucide-react";

const WHATSAPP_NUMBER = "60123456789"; // Replace with your WhatsApp number

const SERVICE_LABELS: Record<string, string> = {
  "jersey-printing": "Custom Jersey Printing",
  photobooth: "Photobooth Services",
  "media-production": "Photography & Videography",
  "web-development": "Website Development",
  other: "Other / Multiple Services",
};

export default function ContactForm() {
  const [formState, setFormState] = useState({
    name: "",
    organization: "",
    phone: "",
    email: "",
    service: "",
    details: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const serviceLabel = SERVICE_LABELS[formState.service] || formState.service;

    const message = [
      `*New Quotation Request*`,
      ``,
      `👤 *Name:* ${formState.name}`,
      `🏢 *Organization:* ${formState.organization || "N/A"}`,
      `📞 *Phone:* ${formState.phone}`,
      `📧 *Email:* ${formState.email}`,
      `🛠 *Service:* ${serviceLabel}`,
      ``,
      `📝 *Project Details:*`,
      `${formState.details}`,
    ].join("%0A");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      "_blank"
    );

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <Send className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
        <p className="text-gray-600">
          Your quotation request has been received. Our team will respond within
          24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formState.name}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label
            htmlFor="organization"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Organization
          </label>
          <input
            type="text"
            id="organization"
            name="organization"
            value={formState.organization}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
            placeholder="Company / University / Organization"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            value={formState.phone}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
            placeholder="+60 12-345 6789"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-1.5"
          >
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formState.email}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="service"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          Service Required <span className="text-red-500">*</span>
        </label>
        <select
          id="service"
          name="service"
          required
          value={formState.service}
          onChange={handleChange}
          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm bg-white"
        >
          <option value="">Select a service</option>
          <option value="jersey-printing">Custom Jersey Printing</option>
          <option value="photobooth">Photobooth Services</option>
          <option value="media-production">Photography & Videography</option>
          <option value="web-development">Website Development</option>
          <option value="other">Other / Multiple Services</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="details"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          Project Details <span className="text-red-500">*</span>
        </label>
        <textarea
          id="details"
          name="details"
          required
          rows={4}
          value={formState.details}
          onChange={handleChange}
          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm resize-y"
          placeholder="Tell us about your project — quantities, timeline, budget, requirements..."
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-primary text-white text-base font-semibold rounded-xl hover:bg-primary-dark transition-colors shadow-lg shadow-primary/25"
      >
        <Send className="w-5 h-5" />
        Send Quotation Request
      </button>
    </form>
  );
}