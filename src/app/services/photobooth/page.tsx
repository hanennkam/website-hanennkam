import type { Metadata } from "next";
import PhotoboothClient from "./client";

export const metadata: Metadata = {
  title: "Photobooth Services",
  description:
    "Interactive photobooth experiences for corporate events, weddings, and parties. Instant prints, digital sharing, and custom backdrops in Malaysia.",
};

export default function PhotoboothPage() {
  return <PhotoboothClient />;
}