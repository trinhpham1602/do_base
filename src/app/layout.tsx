import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { cookies } from "next/headers";

export const metadata: Metadata = {
  title: "trinh.pham",
  description: "Learning",
  icons: {
    icon: "/icon.jpeg",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookiesApi = await cookies();
  // const theme = cookiesApi.get("theme")?.value || "light";
  return (
    <html data-theme={"light"} lang="en">
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
