import { Geist, Geist_Mono } from "next/font/google";
import { ReactNode } from "react";
import localFont from 'next/font/local'
// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });
const googleSansFont = localFont({
    src: '../fonts/GoogleSans-Italic.ttf'
})


export default function RootLayout({
  children,
  modal,
}: {
  children: ReactNode;
  modal: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${googleSansFont.className}h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* navbar component */}
      
       
        {children}
        {modal}
        </body>
    </html>
  );
}