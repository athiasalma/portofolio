import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Portofolio Athia | Manajemen SDM Aparatur & HR",
  description:
    "Portofolio digital fresh graduate Manajemen Sumber Daya Manusia Aparatur (MSDMR / Administrasi Publik & HR) — Rekrutmen, Anjab-ABK, Pelayanan Publik BerAKHLAK, dan Inovasi SDM.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#334155] selection:bg-[#FBCFE8] selection:text-[#334155]">
        {children}
        <Toaster
          position="bottom-center"
          toastOptions={{
            style: {
              borderRadius: "1rem",
              border: "1px solid #FBCFE8",
              background: "#FFF5F7",
              color: "#334155",
              boxShadow: "0 12px 30px -10px rgba(244, 114, 182, 0.3)",
            },
          }}
        />
      </body>
    </html>
  );
}
