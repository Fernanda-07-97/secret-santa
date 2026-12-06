import "./globals.css";

export const metadata = {
  title: "Amico Segreto · Natale 2026",
  description: "Nuestro intercambio familiar de Nochebuena",
  robots: { index: false, follow: false },
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#c8302c" };

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=VT323&family=Abril+Fatface&family=Archivo+Black&family=DM+Serif+Display&family=Bowlby+One&family=Londrina+Solid:wght@900&family=Special+Elite&family=Courier+Prime:wght@400;700&display=swap" />
      </head>
      <body>
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true"><filter id="roughen"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="2" /><feDisplacementMap in="SourceGraphic" scale="3" /></filter></svg>
        {children}
      </body>
    </html>
  );
}
