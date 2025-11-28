import { Geist, Geist_Mono } from "next/font/google";
import '../globals.css';
import LayoutComponent from "@/components/layoutComponent/LayoutComponent";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from 'next-intl/server';
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Bernard Ngassa",
  description: "Portfolio of Bernard Ngassa",
};

export default async function RootLayout({ children, params }) {
   const {locale} = await params;
  const messages = await getMessages();
  return (
    <html className="scroll-smooth" lang={locale} >
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>

        <LayoutComponent >  {children}</LayoutComponent>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
