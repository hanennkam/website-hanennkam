import type { Metadata } from "next";
import PortfolioClient from "./client";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore our recent projects in jersey printing, photobooth, photography, videography, and web development. See our work across Malaysia.",
};

export default function PortfolioPage() {
  return <PortfolioClient />;
}