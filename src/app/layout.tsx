import type { Metadata } from "next";
import { Funnel_Display, Funnel_Sans } from "next/font/google";
import "./app.css";

const display = Funnel_Display({ variable: "--font-funnel-display", subsets: ["latin"], weight: ["300", "400", "500"] });
const sans = Funnel_Sans({ variable: "--font-funnel-sans", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  title: "Progress: a Be Bodywise concept",
  description: "Results take months. Customers quit in weeks. A progress companion that keeps them going long enough to see results.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body style={{ minHeight: "100dvh", display: "flex", flexDirection: "column" }}>{children}</body>
    </html>
  );
}
