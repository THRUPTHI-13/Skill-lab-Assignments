import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Task Manager",
  description: "Simple clean task manager",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="max-w-5xl mx-auto px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
