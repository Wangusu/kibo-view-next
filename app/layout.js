import "./globals.css";

export const metadata = {
  title: "Kibo View | Discover More",
  description: "Discover experiences, day trips, weddings and stays with Kibo View.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
