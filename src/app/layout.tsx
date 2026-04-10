import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "@/components/Provider";

export const metadata: Metadata = {
  title: "Your App",
  description: "Your app description",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Header />
          <div>{children}</div>
          <Toaster
            position="bottom-right"
            toastOptions={{
              className: "font-medium capitalize",
            }}
          />
          <Footer />
        </Providers>
      </body>
    </html>
  );
}