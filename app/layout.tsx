import type { Metadata } from "next";
import { Georama, Roboto_Mono, Homemade_Apple } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { NavBar } from "./components";

const georama = Georama({
  variable: "--font-georama",
  subsets: ["latin"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
});

const homemadeApple = Homemade_Apple({
  variable: "--font-homemade-apple",
  subsets: ["latin"],
  weight: "400",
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
        className={`${georama.variable} ${robotoMono.variable} ${homemadeApple.variable} antialiased`}
      >
        <NavBar />
        {children}
      </body>
    </html>
  );
}
