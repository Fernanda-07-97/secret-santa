import "./globals.css";

export const metadata = {
  title: "Intercambio navideño",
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
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=VT323&family=Abril+Fatface&family=Archivo+Black&family=Caveat:wght@500;700&family=Courier+Prime:wght@400;700&family=Permanent+Marker&family=Special+Elite&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
