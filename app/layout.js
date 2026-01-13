import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import ThemeProvider from "./ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL('https://thecozy-corner.com'),
  title: {
    default: "The Cozy Corner | Curated Online Bookstore",
    template: "%s | The Cozy Corner"
  },
  description:
    "Discover hand-picked book recommendations at The Cozy Corner. Browse fiction, non-fiction, classics, and new releases from your favorite cozy online bookstore.",
  keywords: [
    "online bookstore",
    "buy books online",
    "book recommendations",
    "fiction books",
    "non-fiction books",
    "classic literature",
    "new book releases",
    "curated books"
  ],
  authors: [{ name: "The Cozy Corner" }],
  creator: "The Cozy Corner",
  publisher: "The Cozy Corner",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "The Cozy Corner | Curated Online Bookstore",
    description:
      "Discover hand-picked book recommendations at The Cozy Corner. Your cozy online bookstore for fiction, classics, and new releases.",
    url: 'https://thecozy-corner.com',
    siteName: "The Cozy Corner",
    images: [
      {
        url: "/images/book1.png",
        width: 1200,
        height: 630,
        alt: "The Cozy Corner - Your Online Bookstore",
      },
    ],
    locale: 'en_US',
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Cozy Corner | Curated Online Bookstore",
    description:
      "Discover hand-picked book recommendations at The Cozy Corner, your cozy online bookstore.",
    images: ["/images/book1.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-site-verification',
    yandex: 'your-yandex-verification',
    bing: 'your-bing-verification',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="canonical" href="https://thecozy-corner.com" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-zinc-50 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-50`}
      >
        <ThemeProvider>
          <header className="border-b bg-white dark:bg-zinc-800 dark:border-zinc-700 transition-colors">
            <div className="mx-auto max-w-6xl flex justify-between items-center p-4">
              <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
                The Cozy Corner
              </h1>
              <nav className="space-x-4 text-sm flex items-center">
                <Link href="/" className="text-zinc-900 dark:text-zinc-50 hover:text-zinc-600 dark:hover:text-zinc-300">
                  Home
                </Link>
                <Link href="/about" className="text-zinc-900 dark:text-zinc-50 hover:text-zinc-600 dark:hover:text-zinc-300">
                  About
                </Link>
                <Link href="/books" className="text-zinc-900 dark:text-zinc-50 hover:text-zinc-600 dark:hover:text-zinc-300">
                  Books
                </Link>
                <Link
                  href="/contact"
                  className="text-zinc-900 dark:text-zinc-50 hover:text-zinc-600 dark:hover:text-zinc-300"
                >
                  Contact
                </Link>
              </nav>
            </div>
          </header>

          <main className="mx-auto max-w-6xl p-6">{children}</main>

          <footer className="text-center text-sm text-zinc-500 dark:text-zinc-400 py-6 border-t dark:border-zinc-700">
            <p>© 2026 The Cozy Corner. All rights reserved.</p>
            <p className="mt-2">Your trusted online bookstore for curated book recommendations.</p>
          </footer>

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BookStore",
                name: "The Cozy Corner",
                description: "A curated online bookstore with hand-picked book recommendations for every reader.",
                url: "https://thecozy-corner.com",
                logo: "https://thecozy-corner.com/images/book1.png",
                image: "https://thecozy-corner.com/images/book1.png",
                telephone: "+1-XXX-XXX-XXXX",
                email: "info@thecozy-corner.com",
                address: {
                  "@type": "PostalAddress",
                  addressCountry: "US"
                },
                sameAs: [],
                potentialAction: {
                  "@type": "SearchAction",
                  target: "https://thecozy-corner.com/search?q={search_term_string}",
                  "query-input": "required name=search_term_string"
                }
              }),
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}