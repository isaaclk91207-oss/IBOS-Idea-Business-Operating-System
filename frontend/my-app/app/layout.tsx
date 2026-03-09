import type {Metadata} from 'next';
import {Inter,Montserrat} from 'next/font/google';
import "./globals.css";

// font သတ်မှတ်ခြင့်
const inter = Inter ({ subsets: ['latin'], variable: "--font-inter" });
const montserrat = Montserrat ({ subsets: ['latin'], variable: "--font-montserrat" });

export const metadata: Metadata ={
  title: 'AI Business Strategist | Digital Platform for Business Growth',
  description: 'ရွှေဆိုင်များနှင့် လုပ်ငန်းငယ်များအတွက် AI အခြေပြု Digital Strategy ဖန်တီးပေးသောနေရာ',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${montserrat.variable} antialiased bg-gray-50 text-gray-900`}>
        {/* Navigation Bar */}
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <div className="flex items-center">
                <span className="text-2xl font-bold bg-gradient-to-r from-yellow-600 to-yellow-500 bg-clip-text text-transparent font-montserrat">
                  AI Platform
                </span>
              </div>
              <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-4">
                  <a href="#" className="hover:text-yellow-600 px-3 py-2 transition">Home</a>
                  <a href="#" className="hover:text-yellow-600 px-3 py-2 transition">Services</a>
                  <button className="bg-yellow-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-yellow-700 transition">
                    Get Started
                  </button>
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="min-h-[calc(100vh-128px)]">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 py-8">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} AI Business Platform. Built for Myanmar Entrepreneurs.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}