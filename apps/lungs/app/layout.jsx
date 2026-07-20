import "./globals.css";
import { Analytics } from "@vercel/analytics/next"

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Lungs of Your City",
  description: "One year of breathing your city's air, measured in cigarettes and years of life.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
      <Analytics />
    </html>
  );
}
