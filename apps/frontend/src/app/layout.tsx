import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AffiTrack | Affiliate Tracking Platform",
  description: "Production-ready affiliate tracking platform for Sellers and Marketers.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-zinc-950 text-zinc-100 antialiased`}>
        <AuthProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              className: 'bg-zinc-900 text-white border border-zinc-800',
              duration: 4000,
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
