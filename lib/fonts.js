import { Bodoni_Moda, Marcellus, Montserrat, Pinyon_Script } from "next/font/google";
import localFont from "next/font/local";

export const serif = Marcellus({ subsets: ["latin"], weight: "400", variable: "--serif" });
export const sans = Montserrat({ subsets: ["latin"], style: ["normal", "italic"], variable: "--sans" });
export const display = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], variable: "--display" });
export const script = Pinyon_Script({ subsets: ["latin"], weight: "400" });

// Big DHIMAHI and menu links. Change the file name to try GlovaeModern.ttf
export const brand = localFont({ src: "../public/fonts/FashionNorsa.ttf", variable: "--brand" });
