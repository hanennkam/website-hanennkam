import type { Metadata } from "next";
import WebDevClient from "./client";

export const metadata: Metadata = {
  title: "Web Development",
  description:
    "Custom websites and digital solutions for businesses, organizations, and government agencies. Modern, fast, responsive websites built with cutting-edge technology.",
};

export default function WebDevelopmentPage() {
  return <WebDevClient />;
}