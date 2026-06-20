import type { Metadata } from "next";
import ServicePageClient from "./client";

export const metadata: Metadata = {
  title: "Custom Jersey Printing",
  description:
    "Premium sublimation and screen printing for sports teams, corporate uniforms, and event apparel. High-quality, vibrant prints with fast turnaround in Malaysia.",
};

export default function JerseyPrintingPage() {
  return <ServicePageClient />;
}