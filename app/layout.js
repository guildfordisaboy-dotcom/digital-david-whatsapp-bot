export const metadata = {
  title: "Digital David",
  description: "WhatsApp automated assistant"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Arial, sans-serif", margin: 0, padding: "32px", background: "#f5f7f6", color: "#17221c" }}>
        {children}
      </body>
    </html>
  );
}
