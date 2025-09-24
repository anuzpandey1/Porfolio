import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Anuj Kumar Pandey — Portfolio",
  description: "Portfolio showcasing projects, professional experience, and contact details.",
  metadataBase: new URL("https://anuj-portfolio.com"),
  openGraph: {
    title: "Anuj Kumar Pandey — Portfolio",
    description: "Explore projects, work experience, and get in touch.",
    url: "/",
    siteName: "Anuj Kumar Pandey",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anuj Kumar Pandey — Portfolio",
    description: "Explore projects, work experience, and get in touch.",
    images: ["/og-image.png"],
  },
};

function NavBar() {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-background/70 border-b border-black/10 dark:border-white/10">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold tracking-tight">
          Anuj Kumar Pandey
        </Link>
        <nav className="hidden sm:flex items-center gap-6 text-sm font-medium">
          <Link href="/#about" className="hover:text-primary transition">About</Link>
          <Link href="/#projects" className="hover:text-primary transition">Projects</Link>
          <Link href="/#experience" className="hover:text-primary transition">Experience</Link>
          <Link href="/#contact" className="hover:text-primary transition">Contact</Link>
        </nav>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-black/10 dark:border-white/10 mt-20 bg-background/50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="glass rounded-2xl p-6">
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
            <div>
              <p className="text-lg font-semibold tracking-tight">Anuj Kumar Pandey</p>
              <p className="mt-2 text-sm text-muted-foreground max-w-xs">Software Engineer crafting performant products with a love for polished UI.</p>
              <span className="inline-flex items-center gap-2 mt-4 text-xs text-foreground/90 rounded-full border border-white/10 px-3 py-1">
                <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
                Available for opportunities
              </span>
            </div>
            <div>
              <p className="text-sm font-semibold mb-3">Site</p>
              <nav className="text-sm space-y-2 text-muted-foreground">
                <a href="/#about" className="block hover:text-primary">About</a>
                <a href="/#skills" className="block hover:text-primary">Skills</a>
                <a href="/#projects" className="block hover:text-primary">Projects</a>
                <a href="/#experience" className="block hover:text-primary">Experience</a>
                <a href="/#contact" className="block hover:text-primary">Contact</a>
                <a href="/blog" className="block hover:text-primary">Blog</a>
              </nav>
            </div>
            <div>
              <p className="text-sm font-semibold mb-3">Contact</p>
              <div className="text-sm space-y-2 text-muted-foreground">
                <a href="mailto:anujpandey111201@gmail.com" className="block hover:text-primary">anujpandey111201@gmail.com</a>
                <p>Gurugram, Haryana, India</p>
                <div className="flex items-center gap-5 pt-2">
                  <a href="https://github.com/anuzpandey1" target="_blank" className="hover:text-primary">GitHub</a>
                  <a href="https://www.linkedin.com/in/anuzpandey1?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" className="hover:text-primary">LinkedIn</a>
                  <a href="https://twitter.com/" target="_blank" className="hover:text-primary">Twitter</a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} Anuj Kumar Pandey. All rights reserved.</p>
            <p>Built with Next.js 15 and Tailwind CSS v4. <a href="/SDE_Anuj%201.pdf" target="_blank" rel="noopener" className="hover:text-primary underline ml-1">Download Resume</a></p>
            <a href="#top" className="hover:text-primary">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col relative` }>
        <div id="top" className="sr-only" aria-hidden="true" />
        <div className="bg-grid" aria-hidden="true" />
        <NavBar />
        <main className="flex-1 relative z-10">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
