import "./globals.css";

export const metadata = { 
  title: "Ni istam",
  description: "Nakenduku"
};

export default function RootLayout({ children }) {
  return (
    <html className="font-sans">
      <body>{children}</body>
    </html>
  );
}