import { Geist, Geist_Mono, Inter, Mona_Sans, Montserrat, Playfair_Display, Poppins, Roboto_Mono } from "next/font/google";

import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
// import SmoothScroll from "../../components/layout/SmoothScroll";
import { Toaster } from "react-hot-toast";
import LiveChatWidget from "@/src/components/chat/LiveChatWidget";
import SmoothScroll from "@/src/components/layout/SmoothScroll";



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={` relative `}
      >
        <Header />
        <main>

          <SmoothScroll />
          <Toaster position="top-right" reverseOrder={false} />

          {children}
          <LiveChatWidget />
        </main>

        <Footer />
      </body>
    </html>
  );
}
