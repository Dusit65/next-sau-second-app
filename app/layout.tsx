import type { Metadata } from "next";
// import { Kanit } from "next/font/google";//font import
import localFont from "next/font/local"; //local font import
import "./globals.css";

// const kanit = Kanit({
//   subsets: ["latin"],
//   weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
// });

const dtiSAU = localFont({
  src: "./fonts/DTI-SAU.ttf",
  display: "swap",
});

//METADATA ---ข้อมูลเว็บไซต์ icon title description keywords credit---
export const metadata: Metadata = {
  title: "DTI Coffee Cafe",
  description: "Delicious coffee shop",
  keywords: ["coffee", "cafe", "DTI", "อร่อย", "สุดยอด"],
  icons: {
    icon: "/next.svg",
  },
  authors: [
    {
      name: "DTI Team",
      url: "https://www.DTI_Team.com",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={dtiSAU.className}
      >
        {children}
      </body>
    </html>
  );
}
