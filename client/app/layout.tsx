import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Dashboard",
  description: "Personal dashboard",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="neon-bg">
        <Navbar />
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
