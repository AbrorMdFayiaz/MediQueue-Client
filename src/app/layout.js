// import dns from “node:dns” ;
// dns.setServers ( [ ‘ 8.8.8.8’ , ’ 8.8.4.4’ ] ) ;
import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ToastContainer } from "react-toastify";
import Providers from "./contexts/Providers";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});


const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
// Find the right tutor in minutes
export const metadata = {
  title: "MediQueue - Find best tutors",
  description: "MediQueue is your one-stop destination for finding the best tutors.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>
        {children}
        <Script strategy=""
        <ToastContainer />
        </Providers>
      </body>
    </html>
  );
}
