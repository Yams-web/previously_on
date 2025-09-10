import "./globals.css";
import Navbar from "../../components/Navbar";
import { Provider } from "@/components/ui/provider";
import { Box, Flex } from "@chakra-ui/react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="relative min-h-screen flex flex-col w-screen overflow-x-hidden">
        <Provider>
          <Navbar />
          <Flex pt="2" w="100%" justify="center">
            {children}
          </Flex>
        </Provider>
      </body>
    </html>
  );
}
