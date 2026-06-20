import type { Metadata } from "next";
import ContactClient from "./client";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Hannenkam Rise Ventures. Request a quotation, ask about our services, or discuss your project. We respond within 24 hours.",
};

export default function ContactPage() {
  return <ContactClient />;
}