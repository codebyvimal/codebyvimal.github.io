import type { Metadata } from "next";
import "./globals.css";

const title = "Vimal Prasath · Software portfolio";
const description = "Vimal Prasath builds with AI, Linux, and Python. Explore selected projects, experience, and milestones.";

export const metadata: Metadata = {
  metadataBase: new URL("https://codebyvimal.github.io"),
  title, description,
  alternates: { canonical: "/" },
  icons: { icon: "/logo.jpg", apple: "/logo.jpg" },
  verification: { google: "f84f790a0af46014" },
  openGraph: { title, description, url: "/", type: "website", images: ["/musashi.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/musashi.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
