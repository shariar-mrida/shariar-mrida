import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Md. Shariar Islam Mrida — Full-Stack, ML, Cloud & Robotics Engineer",
  description:
    "Interactive profile website of Md. Shariar Islam Mrida — Full-Stack & Machine Learning Engineer, Cloud & DevOps Builder, Embedded & Robotics Enthusiast, Startup Founder (EpiderAI), and NSU ACM SC Leader.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${syne.variable} dark`}
    >
      <body className="font-[family-name:var(--font-space)] bg-[#050505] text-[#fafafa] antialiased selection:bg-white selection:text-black">
        {children}
      </body>
    </html>
  );
}
