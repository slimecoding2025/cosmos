// app/layout.jsx

import GlobalStyles from "@/components/GlobalStyles";

export const metadata = {
  title: "COSMOS-AI | AI-Powered Cosmic Exploration",
  description: "Harness the power of artificial intelligence to navigate galaxies, decode cosmic phenomena, and chart humanity's course beyond the stars.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <GlobalStyles />
        {children}
      </body>
    </html>
  );
}