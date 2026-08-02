import './globals.css';
import { CartProvider } from '../components/cart-provider';
import Header from '../components/header';
import Footer from '../components/footer';

export const metadata = { title: 'FRUIT / Automotive essentials for the road ahead', description: 'Reliable automotive fluids, filters and tyres delivered across Southeast Asia.' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="zh-CN"><body><CartProvider><Header />{children}<Footer /></CartProvider></body></html>;
}
