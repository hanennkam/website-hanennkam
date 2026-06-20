"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  dark?: boolean;
}

export default function SectionWrapper({
  children,
  className,
  id,
  dark = false,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-16 lg:py-24 px-4 sm:px-6 lg:px-8",
        dark ? "bg-gray-950 text-white" : "bg-white",
        className
      )}
    >
      <div className="max-w-7xl mx-auto">{children}</div>
    </section>
  );
}

export function SectionHeader({
  title,
  subtitle,
  dark = false,
  centered = true,
}: {
  title: string;
  subtitle?: string;
  dark?: boolean;
  centered?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className={cn(
        "mb-12 lg:mb-16",
        centered && "text-center max-w-2xl mx-auto"
      )}
    >
      <h2
        className={cn(
          "text-3xl lg:text-4xl font-bold tracking-tight mb-4",
          dark ? "text-white" : "text-gray-900"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-base lg:text-lg leading-relaxed",
            dark ? "text-gray-400" : "text-gray-600"
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}