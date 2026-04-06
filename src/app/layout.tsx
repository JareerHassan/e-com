import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { AppInitialLoader } from "@/components/FullScreenLoader";
import { CartProvider } from "@/context/CartContext";
import { OrderProvider } from "@/context/OrderContext";
import { UserProvider } from "@/context/UserContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lumina — Single product storefront",
  description:
    "Modern single-product eCommerce experience: hero, product details, cart, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[var(--color-bg)] font-sans">
        <CartProvider>
          <OrderProvider>
            <UserProvider>
              <AppInitialLoader>{children}</AppInitialLoader>
            </UserProvider>
          </OrderProvider>
        </CartProvider>
      </body>
    </html>
  );
}
