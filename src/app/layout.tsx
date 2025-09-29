import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";
import Gnb from "@/components/layout/gnb";
import Footer from "@/components/layout/footer";
import { ThemeProvider } from "next-themes";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "700"], // 400 for regular, 700 for bold
});

export const metadata: Metadata = {
  title: "FrontDev Blog",
  description: "A blog about frontend development",
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          poppins.variable,
          "flex flex-col min-h-screen antialiased"
        )}
      >
        <ThemeProvider>
          <Gnb />
          <main className="flex-grow">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
