import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageWrapper from "@/components/layout/PageWrapper";
import "./globals.css";

export const metadata: Metadata = {
  title: "GFG Student Chapter | PIEMR",
  description: "Official Website of GeeksforGeeks Student Chapter PIEMR",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Inline script prevents theme flash on page load
  const themeScript = `
    (function() {
      try {
        var storedTheme = localStorage.getItem('gfg-theme');
        if (storedTheme === 'light') {
          // default light if uncommented but we default to dark
        } else {
          document.documentElement.setAttribute('data-theme', 'dark');
        }
      } catch (err) {}
    })();
  `;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Navbar />
        <PageWrapper>
          {children}
        </PageWrapper>
        <Footer />
      </body>
    </html>
  );
}
