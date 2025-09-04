import "./globals.css";
import Navbar from "../../components/Navbar";
import { Provider } from "@/components/ui/provider";
import { Box } from "@chakra-ui/react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="relative min-h-screen flex flex-col">
        <Provider>
          <Navbar />
          <Box flex="1" w="100%">
            {children}
          </Box>
        </Provider>
      </body>
    </html>
  );
}
