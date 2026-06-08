import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/common/ThemeProvider/ThemeProvider";
import { Toaster } from "@/components/ui/toaster";
import { AppSettingsProvider } from "@/components/common/AppSettingsProvider/AppSettingsProvider";


const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"]
});

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  title: "DentWork Clinic",
  description: "DentWork Clinic - dental clinic management system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <body
        className={`${poppins.className} antialiased w-full h-screen`}
      >
        <ThemeProvider 
            attribute="class" 
            defaultTheme="system" 
            enableSystem
            disableTransitionOnChange>
          <AppSettingsProvider>
            {children}
            <Toaster />
          </AppSettingsProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
