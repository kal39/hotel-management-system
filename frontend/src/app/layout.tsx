import "@/app/globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

export const metadata = {
  title: "Luxe Stay",
  description: "Premium Hospitality Console",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-zinc-950 text-zinc-100">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}