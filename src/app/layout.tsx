import type { Metadata } from "next";
import "./globals.css";

const title = "Vimal Prasath · Software portfolio";
const description = "Projects and notes from Vimal Prasath, including Linux desktop tools and experiments in Python.";

export const metadata: Metadata = {
  metadataBase: new URL("https://codebyvimal.github.io"),
  title, description,
  icons: { icon: "/logo.jpg", apple: "/logo.jpg" },
  verification: { google: "f84f790a0af46014" },
  openGraph: { title, description, url: "/", type: "website", images: ["/ridgeline.webp"] },
  twitter: { card: "summary_large_image", title, description, images: ["/ridgeline.webp"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
