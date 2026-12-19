import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Fraunces, Figtree } from "next/font/google";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${fraunces.variable} ${figtree.variable} font-body min-h-screen`}>
      <Component {...pageProps} />
    </div>
  );
}
