import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import RipplingBackground from "@/components/RipplingBackground";

export const metadata: Metadata = {
  title: "ArielFlow | Privacy-First AI Planning",
  description: "High-performance orchestration layer designed for teams who treat software as architecture.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-inter antialiased bg-background">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <RipplingBackground />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
