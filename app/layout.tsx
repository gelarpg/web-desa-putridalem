import { Poppins } from "next/font/google";
import "./globals.css";
import PrelineScript from "@/components/PrelineScript";
import ReduxProvider from "@/redux/provider";
import { webConfig } from "@/config/metadata";

const text = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
    <body className={`${text.className} antialiased`}>
        <ReduxProvider>{children}</ReduxProvider>
        <PrelineScript />
      </body>
    </html>
  );
}

export function generateMetadata() {
  const title = `Web ${webConfig.tipe || ""} ${webConfig.nama || ""}`;
  const description =
    `Platform digitalisasi ${webConfig.tipe || ""} ${webConfig.nama || ""}, Kecamatan ${webConfig.kecamatan || ""}, ${webConfig.kabupaten || ""}, Provinsi ${webConfig.provinsi || ""} yang terhubung langsung antar warga`;

  return {
    title: title,
    description,

    openGraph: {
      title: title,
      description,
      images: [
        {
          url: "/images/meta.png",
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: title,
      description,
      images: ["/images/meta.png"],
    },
  };
}