"use client";

import React from "react";

interface SocialLink {
  id: string;
  href: string;
  ariaLabel: string;
  colorClasses: string;
  shimmerColor: string;
  icon: React.ReactNode;
}

const socialLinks: SocialLink[] = [
  // LinkedIn — blue
  {
    id: "linkedin",
    href: "https://www.linkedin.com/in/codebyvimal",
    ariaLabel: "Visit Vimal's LinkedIn profile (codebyvimal)",
    colorClasses:
      "border-blue-600/20 hover:shadow-blue-600/30 hover:border-blue-600/50 hover:from-blue-600/10",
    shimmerColor: "via-blue-400/20",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="w-7 h-7 fill-current text-blue-500 group-hover:text-blue-400 transition-colors duration-300"
        aria-hidden="true"
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  // GitHub — white/neutral
  {
    id: "github",
    href: "https://github.com/codebyvimal",
    ariaLabel: "Visit Vimal's GitHub profile (codebyvimal)",
    colorClasses:
      "border-white/10 hover:shadow-white/20 hover:border-white/30 hover:from-white/10",
    shimmerColor: "via-white/10",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="w-7 h-7 fill-current text-white group-hover:text-white/90 transition-colors duration-300"
        aria-hidden="true"
      >
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
  // X (Twitter) — white
  {
    id: "x-twitter",
    href: "https://x.com/codebyvimal",
    ariaLabel: "Visit Vimal's X profile (codebyvimal)",
    colorClasses:
      "border-white/10 hover:shadow-white/20 hover:border-white/30 hover:from-white/10",
    shimmerColor: "via-white/10",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="w-7 h-7 fill-current text-white group-hover:text-white/90 transition-colors duration-300"
        aria-hidden="true"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.257 5.627L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  // Gmail — red
  {
    id: "gmail",
    href: "mailto:vimworks.ai@gmail.com",
    ariaLabel: "Email Vimal at vimworks.ai@gmail.com",
    colorClasses:
      "border-red-500/20 hover:shadow-red-500/30 hover:border-red-500/50 hover:from-red-500/10",
    shimmerColor: "via-red-400/20",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="w-7 h-7 fill-current text-red-500 group-hover:text-red-400 transition-colors duration-300"
        aria-hidden="true"
      >
        <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 010 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
      </svg>
    ),
  },
];

export default function SocialButtons() {
  return (
    <nav
      aria-label="Social media links"
      className="flex flex-wrap justify-center gap-6 mt-8"
    >
      {socialLinks.map((social) => (
        <a
          key={social.id}
          id={`social-btn-${social.id}`}
          href={social.href}
          target={social.href.startsWith("mailto") ? "_self" : "_blank"}
          rel={
            social.href.startsWith("mailto")
              ? undefined
              : "noopener noreferrer"
          }
          aria-label={social.ariaLabel}
          className={[
            "p-5 rounded-full",
            "backdrop-blur-lg",
            "border bg-gradient-to-tr from-black/60 to-black/40",
            "shadow-lg hover:shadow-2xl",
            "hover:scale-110 hover:rotate-3 active:scale-95 active:rotate-0",
            "transition-all duration-300 ease-out",
            "cursor-pointer",
            "hover:bg-gradient-to-tr hover:to-black/40",
            "group relative overflow-hidden",
            social.colorClasses,
          ].join(" ")}
        >
          {/* Shimmer sweep */}
          <div
            className={`absolute inset-0 bg-gradient-to-r from-transparent ${social.shimmerColor} to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out`}
          />
          {/* Icon */}
          <div className="relative z-10">{social.icon}</div>
        </a>
      ))}
    </nav>
  );
}
