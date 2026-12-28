import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Barbershop 💈 | Fade District - Charlotte, NC",
  description: "Premium barbershop in Charlotte, North Carolina. Book skin fades, beard trims and hot towel shaves online.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
