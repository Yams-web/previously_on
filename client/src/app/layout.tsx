import Navbar from "../../components/Navbar";
import "./globals.css";
import { Provider } from "@/components/ui/provider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className=" relative min-h-screen flex flex-col">
        <Provider>
          <Navbar />
          <main className="flex-1 p-4">
            {children}
          </main>
        </Provider>
      </body>
    </html>
  );
}
