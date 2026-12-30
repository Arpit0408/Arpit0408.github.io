import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const description =
  "Frontend Engineer working with Next.js, TypeScript (TSX), Tailwind CSS, and the MERN stack. Building responsive web apps, admin panels, and browser extensions.";

const title = "Arpit Paliwal · Frontend Engineer · Next.js & MERN";

// Share preview: a screenshot of the bento homepage (1200x630). Retake it when the design changes.
const ogImage = {
  url: "/profile.png",
  width: 1200,
  height: 630,
  alt: "Arpit Paliwal: Frontend Engineer. Bento portfolio with projects, experience and blogs.",
};

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s · Arpit Paliwal",
  },
  description,
  metadataBase: new URL("https://arpit0408.github.io"),
  referrer: "no-referrer",
  openGraph: {
    title,
    description,
    type: "website",
    url: "/",
    siteName: "Arpit Paliwal",
    locale: "en_IN",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${jakarta.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
