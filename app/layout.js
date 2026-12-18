import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/bebas-neue/400.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

// ── EDIT ME: this text shows in the browser tab and in link previews ──
export const metadata = {
  title: "Iman Maity | Marketing × Technology",
  description:
    "MBA (Marketing & Operations) and ex-Capgemini engineer. Building at the intersection of product, marketing and AI. Founder of My Week, 320+ users.",
};

export const viewport = {
  themeColor: "#07080c",
};

// Runs before first paint: restores the saved theme (no flash) and enables scroll-reveal.
const init = `try{var d=document.documentElement;d.classList.add("js");var t=localStorage.getItem("theme");if(!t)t="dark";d.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: init }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
