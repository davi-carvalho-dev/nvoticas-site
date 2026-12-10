import type { ReactNode } from "react";
import "../css/main.css";
import "../css/home.css";

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-br">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Montserrat:wght@500;600&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/img/favicon.png" type="image/png" />
      </head>
      <body>{children}</body>
    </html>
  );
}
