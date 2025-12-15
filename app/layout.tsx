import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sosyal Akış Sıralama Demo",
  description:
    "Facebook benzeri bir sosyal akış üzerinde sıralama algoritmasını gösteren demo."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className="bg-slate-100 text-slate-900 min-h-screen">
        {children}
      </body>
    </html>
  );
}


