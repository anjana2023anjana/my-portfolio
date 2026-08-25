import { Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "@/src/components/Navbar";
import { ThemeProvider } from "@/src/components/ThemeProvider";
import BackToTop from "@/src/components/BackToTop";

const roboto = Roboto({
  weight: ['300', '400', '500', '700', '900'],
  subsets: ['latin'],
  display: 'swap',
});

export const metadata = {
  title: "Software Developer Portfolio",
  description: "Professional portfolio showcasing software engineering projects and skills.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${roboto.className} antialiased selection:bg-brand-500/30 selection:text-brand-900 dark:selection:text-brand-200`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {/* Shiny Gradient Background with smooth theme transitions */}
          <div className="fixed inset-0 -z-50 pointer-events-none overflow-hidden">
            {/* Light Mode Blobs */}
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-br from-brand-300/40 to-teal-300/40 blur-[120px] animate-blob transition-opacity duration-700 opacity-100 dark:opacity-0"></div>
            <div className="absolute top-[20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-emerald-200/30 to-cyan-200/30 blur-[130px] animate-blob animation-delay-2000 transition-opacity duration-700 opacity-100 dark:opacity-0"></div>
            <div className="absolute bottom-[-10%] left-[10%] w-[70%] h-[70%] rounded-full bg-gradient-to-tr from-sky-200/30 to-brand-200/30 blur-[140px] animate-blob animation-delay-4000 transition-opacity duration-700 opacity-100 dark:opacity-0"></div>

            {/* Dark Mode Blobs */}
            <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-brand-900/20 via-teal-900/10 to-transparent blur-[140px] animate-blob transition-opacity duration-700 opacity-0 dark:opacity-100"></div>
            <div className="absolute bottom-[-15%] left-[-5%] w-[70%] h-[70%] rounded-full bg-gradient-to-tr from-violet-950/15 via-brand-950/15 to-transparent blur-[150px] animate-blob animation-delay-3000 transition-opacity duration-700 opacity-0 dark:opacity-100"></div>
          </div>
          <Navbar />
          <main>{children}</main>
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}