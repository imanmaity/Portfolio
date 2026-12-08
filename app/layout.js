import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "./globals.css";

// ── EDIT ME: this text shows in the browser tab and in link previews ──
export const metadata = {
  title: "Iman Maity | Marketing × Technology",
  description:
    "MBA (Marketing & Operations) and ex-Capgemini engineer. Building at the intersection of product, marketing and AI. Founder of My Week, 320+ users.",
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f6" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1015" },
  ],
};

// Runs before first paint: restores the saved theme (no flash) and enables scroll-reveal.
const init = `try{var d=document.documentElement;d.classList.add("js");var t=localStorage.getItem("theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";d.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: init }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
