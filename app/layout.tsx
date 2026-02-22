import { Geologica } from "next/font/google";
import "leaflet/dist/leaflet.css";

const geologica = Geologica({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

import "./globals.css";
import Header from "@/components/Header";

export const metadata = {
  title: "De Brune Sider",
  description: "Find dit stamsted",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="da">
      <body
  		className={`${geologica.className} h-dvh`}
  		style={{ backgroundColor: "var(--color-bg-main)" }}
	  >
        <div className="flex h-dvh flex-col">
          <Header />
          <main className="flex-1 overflow-y-auto">{children}</main>
        </div>
      </body>
    </html>
  );
}
