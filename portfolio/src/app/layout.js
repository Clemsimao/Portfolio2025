import { Outfit, Ovo } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

// Les deux polices sont exposees en variables CSS, reprises dans le @theme de globals.css.
const outfit = Outfit({
  subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--nf-outfit", display: "swap",
});

const ovo = Ovo({
  subsets: ["latin"], weight: ["400"], variable: "--nf-ovo", display: "swap",
});

export const metadata = {
  title: "Clément Simao · développeur d'applications mobiles et web",
  description: "Portfolio de Clément Simao : apps mobiles, jeux et applications web.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${outfit.variable} ${ovo.variable}`} suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
