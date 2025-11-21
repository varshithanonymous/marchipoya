import "./globals.css";

export const metadata = { 
  title: "marchipoya",
  description: "Empowering Codethons with Versatile Web Applications"
};

export default function RootLayout({ children }) {
  return <html><body>{children}</body></html>;
}