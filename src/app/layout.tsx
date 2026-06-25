import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rahul Grover | Full-Stack Developer & Applied AI",
  description:
    "Rahul Grover turns messy business workflows into clean, reliable systems and applies practical AI (LLMs, agents, realtime multimodal) to real product problems. SDE at magicpin, based in Gurugram, India.",
  keywords: [
    "Full-Stack Developer",
    "Applied AI",
    "LLM",
    "AI Agents",
    "MCP",
    "Node.js",
    "Go",
    "Python",
    "React Native",
    "Backend Developer",
    "Gurugram",
  ],
  authors: [{ name: "Rahul Grover" }],
  creator: "Rahul Grover",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rahulgrover.vercel.app",
    title: "Rahul Grover | Full-Stack Developer & Applied AI",
    description:
      "Full-stack developer building revenue-critical systems and applying practical AI (LLMs, agents, realtime multimodal) to real products.",
    siteName: "Rahul Grover Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahul Grover | Full-Stack Developer & Applied AI",
    description:
      "Full-stack developer building revenue-critical systems and applying practical AI to real products.",
    creator: "@rahulgrows",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  var resolved = theme === 'light' ? 'light' : theme === 'dark' ? 'dark' : (systemDark ? 'dark' : 'light');
                  document.documentElement.classList.add(resolved);
                } catch (e) {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider>{children}</ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
