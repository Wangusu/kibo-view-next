import "./globals.css";

const title = "Kibo View | Farm Lodge & Glamping Around Kilimanjaro";
const description =
  "A working farm lodge around Kilimanjaro, Tanzania. Stay in glamping tents, enjoy food from the garden, and book day trips and weddings with Kibo View.";

export const metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    siteName: "Kibo View",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
