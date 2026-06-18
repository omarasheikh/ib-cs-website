import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "IBDP Computer Science Teacher Site",
  description: "Lesson-by-lesson support for the IBDP Computer Science 2025 syllabus, first assessment 2027."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="container">{children}</main>
        <footer className="footer">IBDP Computer Science • SL and HL support • First assessment 2027</footer>
      </body>
    </html>
  );
}
