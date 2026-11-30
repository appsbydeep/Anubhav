import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans/wght.css";
import "./globals.css";
import Header from "@/components/header";
import { Brand } from "@/components/brand";
import { SessionProvider } from "@/components/session";
export const metadata: Metadata = {
  title: {
    default: "Anubhav — A lifetime of experience. Preserved.",
    template: "%s · Anubhav",
  },
  description:
    "A voice-first space to preserve and share human knowledge across generations.",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SessionProvider>
          <Header />
          <main id="main">{children}</main>
          <footer>
            <div className="wrap footer-row">
              <Brand />
              <span>A lifetime of experience. Preserved.</span>
              <span>Inclusive Education</span>
            </div>
          </footer>
        </SessionProvider>
      </body>
    </html>
  );
}
