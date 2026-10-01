import { Montserrat, Archivo_Black, Bebas_Neue } from "next/font/google";
import WhatsAppButton from "@/components/WhatsAppButton/WhatsAppButton.jsx";
import "./globals.css";

const montserrat = Montserrat({
    subsets: ["latin"],
    variable: "--font-montserrat",
});

const archivo_black = Archivo_Black({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-archivo-black",
});

const bebas_neue = Bebas_Neue({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-bebas-neue",
});

export const metadata = {
    title: "Bruna Savelli",
    description: "Bruna Savelli - Desenvolvedora Fullstack",
    icons: {
        icon: "/icons/favicon.ico",
    },
};

export default function RootLayout({ children }) {
    return (
        <html 
            lang="pt-BR" 
            suppressHydrationWarning
            className={`${montserrat.variable} ${archivo_black.variable} ${bebas_neue.variable}`}
        >
            <body>
                {children}
                <WhatsAppButton />
            </body>
        </html>
    );
}