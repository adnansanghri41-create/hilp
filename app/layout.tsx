import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hilal Invest | Invest with clarity",
  description: "A considered approach to building your financial future with Hilal Invest.",
  metadataBase: new URL("https://hilalinvest.pro")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
