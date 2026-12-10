import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ajay Shalot | Assistant Executive Officer Portfolio",
  description: "Ajay Shalot’s professional portfolio for Assistant Executive Officer opportunities. Explore his experience in campaign execution, reporting and customer follow-up.",
  openGraph: {
    title: "Ajay Shalot | Assistant Executive Officer Portfolio",
    description: "Career experience, transferable skills and contact information for Ajay Shalot.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
