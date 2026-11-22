import { Space_Mono } from "next/font/google";
import "./globals.css";

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
});

export const metadata = {
  title: "devfinder | GitHub User Search App",
  description: "Search GitHub users and view their profile details",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={spaceMono.variable}>
      <body className="font-mono antialiased transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}