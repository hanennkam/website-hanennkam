import type { Metadata } from "next";
import MediaProductionClient from "./client";

export const metadata: Metadata = {
  title: "Media Production",
  description:
    "Professional photography and videography for events, corporate profiles, product shoots, and creative campaigns in Malaysia.",
};

export default function MediaProductionPage() {
  return <MediaProductionClient />;
}