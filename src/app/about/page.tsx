import type { Metadata } from "next";
import AboutClient from "./client";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Hannenkam Rise Ventures is a Malaysian creative and technology company providing printing, media production, photobooth, and web development services.",
};

export default function AboutPage() {
  return <AboutClient />;
}