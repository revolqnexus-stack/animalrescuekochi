import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Animal Rescue Kochi | Rescue, Rehabilitate, Rehome",
  description: "Animal Rescue Kochi rescues, treats, and rehomes abandoned, injured, and vulnerable animals in Kochi, Kerala. Adopt, foster, volunteer, or donate to help animals find their forever homes.",
  keywords: [
    "animal rescue kochi",
    "dog adoption kerala",
    "cat adoption kochi",
    "animal welfare",
    "pet adoption india",
    "rescue animals",
    "stray dog rescue",
    "animal shelter kochi",
  ],
  authors: [{ name: "Animal Rescue Kochi" }],
  openGraph: {
    title: "Animal Rescue Kochi | Every Rescued Animal Deserves a Main-Character Ending",
    description: "Rescue, rehabilitation, and adoption for animals in Kochi. Find your new best friend or help us save more lives.",
    type: "website",
    locale: "en_IN",
    url: "https://animalrescuekochi.org",
    siteName: "Animal Rescue Kochi",
  },
  twitter: {
    card: "summary_large_image",
    title: "Animal Rescue Kochi",
    description: "Rescuing and rehoming animals in Kochi, Kerala",
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=Patrick+Hand&display=swap"
          rel="stylesheet"
        />
        <style dangerouslySetInnerHTML={{
          __html: `
            :root {
              --font-bricolage: 'Bricolage Grotesque', system-ui, sans-serif;
              --font-patrick: 'Patrick Hand', cursive;
            }
          `
        }} />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
