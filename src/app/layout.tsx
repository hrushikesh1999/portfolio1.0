import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import StoreProvider from "@/components/StoreProvider";
import ThemeProvider from "./components/themeProvider/ThemeProvider";
import Sidebar from "@/components/sidebar/Sidebar";
import styles from "./layout.module.css"
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://hrushikeshaavula.com"),
  title: "Hrushikesh Aavula | Full-Stack Developer",
  description: "Explore Hrushikesh Aavula’s portfolio, showcasing full-stack engineering, AI-powered solutions, innovative projects, and professional experience.",
  authors: [{ name: "Hrushikesh Aavula" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Hrushikesh Aavula",
    title: "Hrushikesh Aavula | Full-Stack Developer",
    description: "Turning ideas into intelligent digital products through full-stack engineering and applied AI.",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "Hrushikesh Aavula | Full-Stack Developer",
    description: "Turning ideas into intelligent digital products through full-stack engineering and applied AI.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">
      <body className={inter.className}>
        <StoreProvider>
          <ThemeProvider>
            <Sidebar />
            <Header />
            <div className={styles.maincontent}>
              {children}
            </div>
            <Footer />
          </ThemeProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
