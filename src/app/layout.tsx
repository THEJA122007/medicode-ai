import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "MediCode AI",
  description: "AI Healthcare Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950">
        <Navbar />
        {children}
      </body>
    </html>
  );
}