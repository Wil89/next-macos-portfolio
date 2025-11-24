import type { Metadata } from "next";
import { Georama, Roboto_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { NavBar } from "./components";

const georamaSans = Georama({
  variable: "--font-georama-sans",
  subsets: ["latin"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
});

const sfPro = localFont({
  src: [
    {
      path: "../public/fonts/SF-Pro-Display-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/SF-Pro-Display-Medium.otf",
      weight: "500",
      style: "medium",
    },
    {
      path: "../public/fonts/SF-Pro-Display-Bold.otf",
      weight: "700",
      style: "bold",
    },
  ],
  variable: "--font-sf-pro",
});

export const metadata: Metadata = {
  title: "Wilber Ulloa Portfolio",
  description: "MacOs like portfolio website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${georamaSans.variable} ${robotoMono.variable} ${sfPro.variable} antialiased`}
      >
        <NavBar />
        {children}
      </body>
    </html>
  );
}
